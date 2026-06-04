import React, { useState } from 'react';
import Hero from '../components/Hero';
import UploadSection from '../components/UploadSection';
import PhotoEditor from '../components/PhotoEditor';
import PassportGenerator from '../components/PassportGenerator';

import PreviewSection from '../components/PreviewSection';
import ExportSection from '../components/ExportSection';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import FAQ from '../components/FAQ';

export default function Home() {
  const [originalImage, setOriginalImage] = useState(null);
  const [editedImage, setEditedImage] = useState(null);
  const [finalImage, setFinalImage] = useState(null);

  return (
    <div className="pt-20">
      <Hero onGetStarted={() => document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' })} />
      
      <section id="upload-section" className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Create Your Photo</h2>
            <p className="text-subtext text-lg max-w-2xl mx-auto">Upload any portrait and let our browser-based tools perfectly format it for passport, visa, or ID compliance.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              {!originalImage ? (
                <UploadSection onImageUpload={setOriginalImage} />
              ) : (
                <div className="space-y-8">
                  <PhotoEditor 
                    image={originalImage} 
                    onImageEdited={setEditedImage} 
                    onReset={() => {
                      setOriginalImage(null);
                      setEditedImage(null);
                      setFinalImage(null);
                    }} 
                  />
                  {editedImage && (
                    <PassportGenerator 
                      image={editedImage} 
                      onImageGenerated={setFinalImage} 
                    />
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-8">
              {(originalImage && finalImage) && (
                <PreviewSection original={originalImage} final={finalImage} />
              )}
              {finalImage && (
                <ExportSection image={finalImage} />
              )}
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
      <Features />
      <FAQ />
    </div>
  );
}
