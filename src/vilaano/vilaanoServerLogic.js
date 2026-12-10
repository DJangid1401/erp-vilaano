/**
 * Vilaano Server-Side Dispatch, Billing & Return Logic
 * Extracted from erp-siona (src/lib/server-fns.js)
 */

export function getEffectiveDispatchBrand(dispatchType, billingBrand, originCompany) {
  return dispatchType === "customer"
    ? String(billingBrand || "").trim() || "Vilaano"
    : originCompany;
}

export function resolveVilaanoStockOwner(company) {
  const isVilaano = company === "Vilaano";
  return {
    isVilaano,
    stockOwnerCompany: isVilaano ? "Siona Plasto" : company,
  };
}

export function filterEligibleBagsForVilaano(allPacks, company) {
  const isVilaano = company === "Vilaano";
  return allPacks.filter((p) => {
    if (p.kind !== "BAG" || Number(p.totalPackets || 0) <= 0) return false;
    return isVilaano
      ? p.company === "Siona Plasto" && p.status === "Packed / Ready"
      : p.destinationCompany === company && p.status === "Received";
  });
}

export async function executeVilaanoSale({
  service,
  data,
  actor,
  actorId,
  ist,
  addDaysToIsoDate,
  writeAuditActivity,
}) {
  const stockOwnerCompany = "Siona Plasto";
  const companyCatalog = await service.entities.StockItem.filter({ company: stockOwnerCompany });

  // 1. Validate & deduct directly from Siona Plasto StockItem
  for (const line of data.items) {
    const cleanSku = String(line.sku || "").trim().toUpperCase();
    const stockRow =
      (line.stockItemId && companyCatalog.find((s) => s.id === line.stockItemId)) ||
      companyCatalog.find(
        (s) =>
          String(s.uniqueCode || "").toUpperCase() === cleanSku ||
          String(s.sku || "").toUpperCase() === cleanSku,
      );

    if (!stockRow) {
      throw new Error(`Product ${cleanSku} not found in ${stockOwnerCompany} catalog.`);
    }

    const currentStock = Number(stockRow.stock || 0);
    const sellQty = Number(line.qty || 0);
    if (sellQty > currentStock + 0.0001) {
      throw new Error(`Insufficient stock for ${cleanSku} (${stockRow.name}).`);
    }

    const nextStock = Math.max(0, Number((currentStock - sellQty).toFixed(3)));
    await service.entities.StockItem.update(stockRow.id, {
      stock: nextStock,
      stockOut: Number(((Number(stockRow.stockOut) || 0) + sellQty).toFixed(3)),
      status:
        nextStock <= 0
          ? "Out of Stock"
          : nextStock <= (Number(stockRow.minStock) || 5)
            ? "Low Stock"
            : "Optimal",
    });
  }

  // 2. Sync active Siona Plasto "Packed / Ready" bags FIFO
  const allPacks = await service.entities.PackUnit.list("-created_date", 500);
  const eligibleBags = filterEligibleBagsForVilaano(allPacks, "Vilaano");

  const usedBagCodes = new Set();
  for (const line of data.items) {
    let remToDeduct = Number(line.qty || 0);
    const cleanSku = String(line.sku || "").toUpperCase();

    for (const bag of eligibleBags) {
      if (remToDeduct <= 0.0001) break;
      const bagItems = [...(bag.items || [])];
      const idx = bagItems.findIndex((bi) => String(bi.sku || "").toUpperCase() === cleanSku);
      if (idx >= 0 && Number(bagItems[idx].qty || 0) > 0) {
        const take = Math.min(remToDeduct, Number(bagItems[idx].qty || 0));
        bagItems[idx].qty = Number((Number(bagItems[idx].qty) - take).toFixed(3));
        remToDeduct = Number((remToDeduct - take).toFixed(3));
        usedBagCodes.add(bag.packCode);

        const filteredItems = bagItems.filter((bi) => Number(bi.qty || 0) > 0);
        const nextTotal = Number(
          filteredItems.reduce((s, bi) => s + Number(bi.qty || 0), 0).toFixed(3),
        );
        bag.items = filteredItems;
        bag.totalPackets = nextTotal;

        await service.entities.PackUnit.update(bag.id, {
          items: filteredItems,
          totalPackets: nextTotal,
          status: nextTotal <= 0 ? "Sold / Empty" : bag.status,
        });
      }
    }
  }

  // 3. Totals, GST & Payment
  const computedItems = data.items.map((it) => ({
    ...it,
    lineTotal: Number((Number(it.qty) * Number(it.unitPrice)).toFixed(2)),
  }));
  const totalPackets = Number(computedItems.reduce((s, i) => s + Number(i.qty), 0).toFixed(3));
  const subtotal = Number(computedItems.reduce((s, i) => s + i.lineTotal, 0).toFixed(2));
  const discountAmt = Number(data.discount || 0);
  const taxableValue = Math.max(0, Number((subtotal - discountAmt).toFixed(2)));
  const gstRate = data.gstType === "NONE" ? 0 : Number(data.gstRate || 0);
  const totalTax = gstRate > 0 ? Number(((taxableValue * gstRate) / 100).toFixed(2)) : 0;
  const cgstAmount = data.gstType === "CGST_SGST" ? Number((totalTax / 2).toFixed(2)) : 0;
  const sgstAmount = data.gstType === "CGST_SGST" ? Number((totalTax - cgstAmount).toFixed(2)) : 0;
  const igstAmount = data.gstType === "IGST" ? totalTax : 0;
  const grandTotal = Number((taxableValue + totalTax).toFixed(2));

  let cashPaid = 0;
  let upiPaid = 0;
  let creditDueAmount = 0;
  if (data.paymentMode === "Split") {
    cashPaid = Number(Number(data.cashPaid || 0).toFixed(2));
    upiPaid = Number(Number(data.upiPaid || 0).toFixed(2));
    creditDueAmount = Math.max(0, Number((grandTotal - (cashPaid + upiPaid)).toFixed(2)));
  } else if (data.paymentMode === "Credit") {
    creditDueAmount = grandTotal;
  } else if (data.paymentMode === "Cash") {
    cashPaid = grandTotal;
  } else if (data.paymentMode === "UPI") {
    upiPaid = grandTotal;
  }

  const hasCreditPortion = creditDueAmount > 0.009;
  const dueDate = hasCreditPortion ? addDaysToIsoDate(ist.date, Number(data.billingCycleDays ?? 0)) : "";
  const customPrefix = String(data.invoicePrefix || "").trim().toUpperCase();
  const prefix = customPrefix || "INV-VIL-";
  const invoiceNo = `${prefix}${ist.stamp}-${Date.now().toString().slice(-4)}`;

  const saleOrder = await service.entities.SalesOrder.create({
    invoiceNo,
    date: ist.date,
    soldAt: ist.iso,
    company: "Vilaano",
    customerId: data.customerId || "",
    customerName: data.customerName.trim(),
    customerPhone: (data.customerPhone || "").trim(),
    customerGstin: String(data.customerGstin || "").trim().toUpperCase(),
    receiverName: (data.receiverName || "").trim(),
    paymentMode: data.paymentMode,
    cashPaid,
    upiPaid,
    creditDueAmount,
    paymentStatus: hasCreditPortion ? "Credit Due" : "Paid",
    dueDate,
    items: computedItems,
    totalPackets,
    subtotal,
    discount: discountAmt,
    gstRate,
    gstType: gstRate > 0 ? data.gstType : "NONE",
    cgstAmount,
    sgstAmount,
    igstAmount,
    totalTax,
    grandTotal,
    soldBy: actor,
    status: "Completed",
  });

  await service.entities.StockOutRecord.create({
    date: ist.date,
    scannedAt: ist.iso,
    company: stockOwnerCompany,
    dispatchType: "customer",
    billingBrand: "Vilaano",
    bagCodes: Array.from(usedBagCodes),
    itemsSnapshot: computedItems.map((i) => ({
      bagCode: i.bagCode || "COUNTER",
      sku: i.sku,
      itemName: i.name,
      qty: i.qty,
      uom: i.unit,
    })),
    sku: computedItems[0]?.sku || "RETAIL",
    itemName: `${computedItems.length} Retail Item(s) (${totalPackets} units)`,
    quantity: totalPackets,
    uom: computedItems[0]?.unit || "KGS",
    customer: `${data.customerName.trim()}${data.receiverName?.trim() ? ` [Rcv: ${data.receiverName.trim()}]` : ""}`,
    destination: "Vilaano Retail Counter",
    referenceNo: invoiceNo,
    dispatchedBy: actor,
    performedBy: actor,
    actorId,
    unitPrice: grandTotal / Math.max(0.01, totalPackets),
    mode: `Retail Sale (${data.paymentMode})`,
    status: "Dispatched",
  });

  await writeAuditActivity(service, {
    company: "Vilaano",
    user: actor,
    action: `${hasCreditPortion ? "Credit/Split Bill" : "Retail Sale"} ${invoiceNo}: ₹${grandTotal.toLocaleString("en-IN")} → ${data.customerName}`,
    actionType: "retail_sale",
    referenceCode: invoiceNo,
    beforeState: `${stockOwnerCompany} Live Stock`,
    afterState: `Total ₹${grandTotal.toLocaleString("en-IN")}`,
    reason: "Vilaano counter retail invoice",
  });

  return { ok: true, saleOrder };
}

export async function returnVilaanoSale({ service, sale }) {
  const stockOwnerCompany = sale.company === "Vilaano" ? "Siona Plasto" : sale.company;
  const companyCatalog = await service.entities.StockItem.filter({ company: stockOwnerCompany });

  for (const line of sale.items || []) {
    const cleanSku = String(line.sku || "").toUpperCase();
    const stockRow = companyCatalog.find(
      (s) =>
        String(s.uniqueCode || "").toUpperCase() === cleanSku ||
        String(s.sku || "").toUpperCase() === cleanSku,
    );
    if (stockRow) {
      const restored = Number(((Number(stockRow.stock) || 0) + Number(line.qty || 0)).toFixed(3));
      await service.entities.StockItem.update(stockRow.id, {
        stock: restored,
        status: restored > 0 ? "Optimal" : "Out of Stock",
      });
    }
  }
}
