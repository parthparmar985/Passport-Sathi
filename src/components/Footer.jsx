import React from 'react';
import { FaPassport } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/80 backdrop-blur-xl pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center">
                <FaPassport className="text-white text-sm" />
              </div>
              <span className="text-xl font-bold">Passport-<span className="text-primary">Sathi</span></span>
            </div>
            <p className="text-subtext max-w-sm mb-6 leading-relaxed">
              Generate professional passport, visa, and ID photos directly from your browser in seconds. No backend, no data stored. 100% private and secure.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-6">Product</h3>
            <ul className="space-y-4">
              <li><a href="#features" className="text-subtext hover:text-accent transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="text-subtext hover:text-accent transition-colors">Format Guide</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Legal</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-subtext hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-subtext hover:text-accent transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-subtext hover:text-accent transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="text-subtext hover:text-accent transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-subtext text-sm">
            © {new Date().getFullYear()} Passport-Sathi. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-subtext">
            <span>Developed with ❤️ by</span>
            <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold tracking-wide shadow-[0_0_15px_rgba(79,70,229,0.3)]">
              Parth Parmar
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
