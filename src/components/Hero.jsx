import React from 'react';
import { motion } from 'framer-motion';
import { FaUpload, FaChevronRight } from 'react-icons/fa';

export default function Hero({ onGetStarted }) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block mb-4 px-4 py-1.5 rounded-full glass border border-white/10 text-sm font-medium text-accent"
        >
          ✨ 100% Free & Browser-Based
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Generate Passport Photos<br />
          <span className="text-gradient">In Seconds</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-subtext max-w-2xl mx-auto mb-10"
        >
          Professional passport, visa, and ID photos directly from your browser. AI-powered formatting, strict compliance checks, and print-ready exports.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button 
            onClick={onGetStarted}
            className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-3 hover:scale-105 active:scale-95 glow-effect"
          >
            <FaUpload />
            Upload Photo
          </button>
          <button className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white rounded-xl font-semibold transition-all border border-white/10 flex items-center justify-center gap-2 hover:scale-105 active:scale-95 glow-effect">
            Learn More
            <FaChevronRight className="text-sm" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
