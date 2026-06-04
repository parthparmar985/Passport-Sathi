import React from 'react';
import { motion } from 'framer-motion';
import { FaPassport } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <FaPassport className="text-white text-xl" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Passport-<span className="text-primary">Sathi</span></span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-6"
          >
            <a href="#how-it-works" className="text-subtext hover:text-white transition-colors text-sm font-medium hidden md:block">How it Works</a>
            <a href="#features" className="text-subtext hover:text-white transition-colors text-sm font-medium hidden md:block">Features</a>
            <a href="#faq" className="text-subtext hover:text-white transition-colors text-sm font-medium hidden md:block">FAQ</a>
          </motion.div>
        </div>
      </div>
    </nav>
  );
}
