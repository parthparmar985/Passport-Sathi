import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  { num: '01', title: 'Upload Photo', desc: 'Take a selfie or upload an existing portrait against a plain background.' },
  { num: '02', title: 'Customize Photo', desc: 'Crop, adjust brightness, and select your required passport or visa size.' },
  { num: '03', title: 'Download & Print', desc: 'Export as a single image or generate an A4 sheet ready for professional printing.' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-subtext text-lg">Three simple steps to your perfect passport photo.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0" />
          
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full glass border-2 border-primary flex items-center justify-center mb-8 relative z-10 bg-background shadow-[0_0_30px_rgba(79,70,229,0.3)] group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent">{step.num}</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-subtext">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
