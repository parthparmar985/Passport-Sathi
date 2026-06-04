import React, { useState, useEffect } from 'react';
import { FaPalette, FaRulerCombined, FaMagic, FaTimes } from 'react-icons/fa';
import { removeBackground } from '@imgly/background-removal';

const SIZES = [
  { id: '35x45', label: '35x45 mm', desc: 'Europe, UK, Australia' },
  { id: '2x2', label: '2x2 inch', desc: 'USA, India' },
  { id: '51x51', label: '51x51 mm', desc: 'Standard Visa' }
];

const PRESET_BACKGROUNDS = [
  { id: 'white', label: 'White', color: '#FFFFFF' },
  { id: 'blue', label: 'Blue', color: '#1D4ED8' },
  { id: 'gray', label: 'Light Gray', color: '#F3F4F6' }
];

export default function PassportGenerator({ image, onImageGenerated }) {
  const [size, setSize] = useState(SIZES[0]);
  const [backgroundColor, setBackgroundColor] = useState('#FFFFFF');
  
  const [isRemovingBg, setIsRemovingBg] = useState(false);
  const [bgRemovedImage, setBgRemovedImage] = useState(null);

  const workingImage = bgRemovedImage || image;

  useEffect(() => {
    generateFinal();
  }, [workingImage, size, backgroundColor]);

  const handleRemoveBackground = async () => {
    setIsRemovingBg(true);
    try {
      const blob = await removeBackground(image);
      const url = URL.createObjectURL(blob);
      setBgRemovedImage(url);
    } catch (error) {
      console.error('Error removing background:', error);
      alert('Failed to remove background.');
    } finally {
      setIsRemovingBg(false);
    }
  };

  const generateFinal = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      let width = 600;
      let height = size.id === '2x2' || size.id === '51x51' ? 600 : 771; 
      
      canvas.width = width;
      canvas.height = height;

      // 1. Draw Background Color
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw User Photo (with original background)
      ctx.drawImage(img, 0, 0, width, height);
      
      onImageGenerated(canvas.toDataURL('image/jpeg', 0.95));
    };
    img.src = workingImage;
  };

  return (
    <div className="glass-card p-6">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
        2. Pro Settings <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gradient-to-r from-accent to-primary text-white ml-2 uppercase">Simple Tools</span>
      </h3>
      
      <div className="space-y-8">
        {/* Background Removal */}
        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-accent mb-3 uppercase tracking-wider"><FaMagic /> AI Background Removal</h4>
          <div className="flex gap-3">
            <button 
              onClick={handleRemoveBackground}
              disabled={isRemovingBg || bgRemovedImage}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${bgRemovedImage ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'}`}
            >
              {isRemovingBg ? <FaMagic className="animate-spin" /> : <FaMagic />}
              {isRemovingBg ? 'Processing...' : bgRemovedImage ? 'Background Removed' : 'Remove Background'}
            </button>
            {bgRemovedImage && (
              <button 
                onClick={() => setBgRemovedImage(null)}
                className="px-4 py-2.5 bg-red-500/20 hover:bg-red-500/40 text-red-400 rounded-lg text-sm border border-red-500/50 transition-colors"
                title="Undo"
              >
                <FaTimes />
              </button>
            )}
          </div>
        </div>

        {/* Size Selection */}
        <div>
          <h4 className="flex items-center gap-2 text-sm font-semibold text-subtext mb-3 uppercase tracking-wider"><FaRulerCombined /> Select Format Size</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {SIZES.map(s => (
              <button 
                key={s.id}
                onClick={() => setSize(s)}
                className={`p-3 rounded-xl border text-left transition-all ${size.id === s.id ? 'border-primary bg-primary/10 shadow-[0_0_15px_rgba(79,70,229,0.2)]' : 'border-white/10 hover:border-white/30 bg-black/20'}`}
              >
                <div className="font-semibold text-white">{s.label}</div>
                <div className="text-xs text-subtext mt-1">{s.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Background Color Picker */}
        <div>
          <h4 className="flex items-center gap-2 text-sm font-semibold text-subtext mb-3 uppercase tracking-wider"><FaPalette /> Studio Background</h4>
          <div className="flex flex-wrap items-center gap-4">
            {PRESET_BACKGROUNDS.map(bg => (
              <button
                key={bg.id}
                onClick={() => setBackgroundColor(bg.color)}
                className={`w-12 h-12 rounded-full border-2 transition-all flex items-center justify-center shadow-lg ${backgroundColor.toUpperCase() === bg.color.toUpperCase() ? 'border-primary scale-110 shadow-primary/40' : 'border-white/20 hover:scale-105'}`}
                style={{ backgroundColor: bg.color }}
                title={bg.label}
              />
            ))}
            
            <div className="relative group">
              <input 
                type="color" 
                value={backgroundColor} 
                onChange={(e) => setBackgroundColor(e.target.value)}
                className="w-12 h-12 rounded-full border-2 border-white/20 hover:border-primary/50 hover:scale-105 transition-all cursor-pointer opacity-0 absolute inset-0 z-10"
                title="Custom Color"
              />
              <div 
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${!PRESET_BACKGROUNDS.some(bg => bg.color.toUpperCase() === backgroundColor.toUpperCase()) ? 'border-primary scale-110 shadow-[0_0_15px_rgba(79,70,229,0.4)]' : 'border-white/20'}`}
                style={{ 
                  background: !PRESET_BACKGROUNDS.some(bg => bg.color.toUpperCase() === backgroundColor.toUpperCase()) 
                    ? backgroundColor 
                    : 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)' 
                }}
              >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
