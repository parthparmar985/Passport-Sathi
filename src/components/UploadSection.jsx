import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { FaCloudUploadAlt, FaFileImage } from 'react-icons/fa';

export default function UploadSection({ onImageUpload }) {
  const onDrop = useCallback(acceptedFiles => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      const reader = new FileReader();
      reader.onload = () => {
        onImageUpload(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1
  });

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-8 md:p-12 text-center"
    >
      <div 
        {...getRootProps()} 
        className={`border-2 border-dashed rounded-2xl p-12 transition-all cursor-pointer glow-effect ${
          isDragActive ? 'border-primary bg-primary/10' : 'border-white/20 hover:border-primary/50 hover:bg-white/5'
        }`}
      >
        <input {...getInputProps()} />
        <div className="w-20 h-20 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6">
          <FaCloudUploadAlt className={`text-4xl ${isDragActive ? 'text-primary' : 'text-subtext'}`} />
        </div>
        <h3 className="text-2xl font-bold mb-2">Drag & Drop your photo here</h3>
        <p className="text-subtext mb-6">or click to browse from your device</p>
        <div className="flex items-center justify-center gap-4 text-sm text-subtext/70">
          <span className="flex items-center gap-1"><FaFileImage /> JPG, PNG</span>
          <span>•</span>
          <span>Max 10MB</span>
        </div>
      </div>
    </motion.div>
  );
}
