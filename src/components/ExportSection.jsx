import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { FaFilePdf, FaImage, FaSpinner } from 'react-icons/fa';

export default function ExportSection({ image }) {
  const [copies, setCopies] = useState(8);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const downloadImage = (format) => {
    const a = document.createElement('a');
    a.href = image;
    a.download = `passport-photo.${format}`;
    a.click();
  };

  const generatePDF = () => {
    setIsGenerating(true);
    
    const pdf = new jsPDF('p', 'mm', 'a4');
    const img = new Image();
    
    img.onload = () => {
      // Determine physical print size based on aspect ratio of the generated image
      let photoW = 35; 
      let photoH = 45;
      
      // If the image is square (e.g. 600x600 for 2x2 inch)
      if (Math.abs(img.width - img.height) < 10) {
        photoW = 51;
        photoH = 51;
      }
      
      const startX = 10;
      const startY = 10;
      const gapX = 10;
      const gapY = 10;
      
      const pageWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      
      // Calculate how many fit on one page
      const cols = Math.floor((pageWidth - startX * 2 + gapX) / (photoW + gapX));
      const rows = Math.floor((pageHeight - startY * 2 + gapY) / (photoH + gapY));
      const photosPerPage = cols * rows;
      
      const numCopies = Math.max(1, Math.min(copies, 1000)); 
      let currentCopy = 0;
      
      let r = 0;
      let c = 0;
      
      while (currentCopy < numCopies) {
        if (currentCopy > 0 && currentCopy % photosPerPage === 0) {
          pdf.addPage();
          r = 0;
          c = 0;
        }
        
        const x = startX + (c * (photoW + gapX));
        const y = startY + (r * (photoH + gapY));
        
        pdf.addImage(image, 'JPEG', x, y, photoW, photoH);
        
        // Draw cut lines (light gray border)
        pdf.setDrawColor(200);
        pdf.setLineWidth(0.1);
        pdf.rect(x, y, photoW, photoH);
        
        c++;
        if (c >= cols) {
          c = 0;
          r++;
        }
        
        currentCopy++;
      }
      
      pdf.save(`passport-sheet-${numCopies}-copies.pdf`);
      setIsGenerating(false);
    };
    img.src = image;
  };

  return (
    <div className="glass-card p-6 border-primary/30 shadow-[0_0_20px_rgba(79,70,229,0.15)]">
      <h3 className="text-xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Export Options</h3>
      
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-subtext mb-3 uppercase tracking-wider">Digital Copies</h4>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => downloadImage('jpg')}
              className="py-3 px-4 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 border border-white/10"
            >
              <FaImage className="text-primary" /> Download JPG
            </button>
            <button 
              onClick={() => downloadImage('png')}
              className="py-3 px-4 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 border border-white/10"
            >
              <FaImage className="text-primary" /> Download PNG
            </button>
          </div>
        </div>

        <div className="pt-5 border-t border-white/10">
          <h4 className="text-sm font-semibold text-subtext mb-3 uppercase tracking-wider">Print Layout (A4)</h4>
          
          <div className="flex items-center gap-4 mb-4 bg-white/5 p-4 rounded-xl border border-white/5">
            <label className="text-sm font-medium text-white flex-1">
              Number of copies:
              <span className="block text-xs text-subtext font-normal mt-0.5">Max 1000 copies (Auto multi-page)</span>
            </label>
            <input 
              type="number" 
              min="1" 
              max="1000" 
              value={copies} 
              onChange={(e) => setCopies(parseInt(e.target.value) || '')}
              onBlur={() => {
                if (!copies || copies < 1) setCopies(1);
                if (copies > 1000) setCopies(1000);
              }}
              className="w-24 py-2.5 px-3 bg-black/60 border border-white/20 rounded-lg text-white text-center font-bold text-lg focus:outline-none focus:border-primary transition-colors shadow-inner"
            />
          </div>
          
          <button 
            onClick={generatePDF}
            disabled={isGenerating}
            className="w-full py-4 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100"
          >
            {isGenerating ? <FaSpinner className="animate-spin" /> : <FaFilePdf />}
            {isGenerating ? 'Generating PDF...' : `Download PDF Sheet (${copies || 1} copies)`}
          </button>
        </div>
      </div>
    </div>
  );
}
