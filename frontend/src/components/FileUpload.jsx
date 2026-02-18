import React, { useState } from 'react';
import { Upload, FileCheck, X } from 'lucide-react';

export default function FileUpload({ onFileSelect }) {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const uploadedFile = e.dataTransfer.files[0];
    if (uploadedFile?.type === "application/pdf") {
      setFile(uploadedFile);
      onFileSelect(uploadedFile);
    }
  };

  return (
    <div 
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`
        relative border-2 border-dashed rounded-xl p-10 transition-all text-center
        ${isDragging ? 'border-blue-500 bg-blue-500/5' : 'border-slate-800 bg-slate-950/30'}
        ${file ? 'border-green-500/50' : 'hover:border-slate-700'}
      `}
    >
      {file ? (
        <div className="flex flex-col items-center animate-in zoom-in-95 duration-300">
          <div className="p-3 bg-green-500/10 rounded-full mb-3">
            <FileCheck className="text-green-500" size={32} />
          </div>
          <p className="text-sm font-medium text-slate-200">{file.name}</p>
          <button 
            onClick={() => setFile(null)}
            className="mt-4 text-xs text-slate-500 hover:text-red-400 flex items-center gap-1"
          >
            <X size={14} /> Remove
          </button>
        </div>
      ) : (
        <>
          <Upload className="mx-auto mb-4 text-slate-600 group-hover:text-blue-400" size={40} />
          <p className="text-slate-400 text-sm">Drag & drop your resume, or <span className="text-blue-500 font-semibold">browse</span></p>
          <p className="text-[10px] text-slate-600 mt-2 uppercase tracking-widest font-bold">PDF Only • Max 5MB</p>
          <input 
            type="file" 
            className="absolute inset-0 opacity-0 cursor-pointer" 
            accept=".pdf"
            onChange={(e) => {
              setFile(e.target.files[0]);
              onFileSelect(e.target.files[0]);
            }}
          />
        </>
      )}
    </div>
  );
}