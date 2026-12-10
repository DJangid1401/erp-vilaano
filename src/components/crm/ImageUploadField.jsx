import React, { useEffect, useRef, useState } from "react";
import { Camera, FolderOpen, ImagePlus, X } from "lucide-react";

export default function ImageUploadField({ value, onChange, label = "Upload Image" }) {
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const openFileExplorer = () => {
    setMenuOpen(false);
    fileInputRef.current?.click();
  };

  const openCamera = async () => {
    setMenuOpen(false);
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      cameraInputRef.current?.click();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      setCameraOpen(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 50);
    } catch {
      cameraInputRef.current?.click();
    }
  };

  const snapPhoto = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    onChange(dataUrl);
    stopCamera();
  };

  return (
    <div className="sm:col-span-2 relative space-y-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-700">{label}</span>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200 bg-white px-3 py-1.5 text-xs font-bold text-purple-700 shadow-2xs hover:bg-purple-50"
        >
          <ImagePlus className="h-3.5 w-3.5" />
          {value ? "Change Image" : "Upload File"}
        </button>
      </div>

      {/* Options shown when Upload File is clicked */}
      {menuOpen && (
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-purple-200 bg-white p-2 shadow-sm">
          <button
            type="button"
            onClick={openFileExplorer}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:border-purple-400 hover:bg-purple-50 hover:text-purple-700"
          >
            <FolderOpen className="h-4 w-4 text-purple-600" />
            File Explorer
          </button>

          <button
            type="button"
            onClick={openCamera}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-purple-200 bg-purple-50 px-3 py-2 text-xs font-bold text-purple-700 hover:bg-purple-100"
          >
            <Camera className="h-4 w-4" />
            Camera
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />

      {cameraOpen && (
        <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-900 p-2">
          <video ref={videoRef} autoPlay playsInline className="max-h-52 w-full rounded object-cover" />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={stopCamera}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-bold text-white"
            >
              <X className="h-3.5 w-3.5" /> Cancel
            </button>
            <button
              type="button"
              onClick={snapPhoto}
              className="inline-flex items-center gap-1 rounded-lg bg-purple-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-purple-700"
            >
              <Camera className="h-3.5 w-3.5" /> Capture Photo
            </button>
          </div>
        </div>
      )}

      {value && (
        <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-2">
          <img
            src={value}
            alt="Preview"
            className="h-12 w-12 rounded-lg border border-slate-200 object-cover"
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-xs font-bold text-rose-600 hover:underline"
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
}
