import React from 'react';

export default function PreviewSection({ original, final }) {
  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold mb-4">Preview</h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <span className="text-xs text-subtext font-medium block mb-2 uppercase tracking-wider">Before</span>
          <div className="aspect-[3/4] bg-black/50 rounded-lg overflow-hidden border border-white/10">
            <img src={original} alt="Original" className="w-full h-full object-cover" />
          </div>
        </div>
        <div>
          <span className="text-xs text-primary font-medium block mb-2 uppercase tracking-wider">After</span>
          <div className="aspect-[3/4] bg-black/50 rounded-lg overflow-hidden border border-primary/30 shadow-[0_0_15px_rgba(79,70,229,0.2)]">
            <img src={final} alt="Final" className="w-full h-full object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
}
