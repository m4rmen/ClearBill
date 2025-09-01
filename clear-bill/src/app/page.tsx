"use client"
import React, { useRef, useState } from "react";

export default function Home() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log("Captured file:", file);
      const url = URL.createObjectURL(file);
      console.log("Preview URL:", url);
      setImageUrl(url);
    }
  };

  return (
    <div className="p-4">
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Captured"
          className="w-full h-auto rounded shadow"
        />
      )}
      <button
        onClick={handleClick}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Open Camera
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
