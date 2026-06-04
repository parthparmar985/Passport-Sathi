import React from 'react';
import { motion } from 'framer-motion';
import { FaBolt, FaShieldAlt, FaCloudUploadAlt, FaWifi, FaImages, FaMedal } from 'react-icons/fa';

const features = [
  { icon: FaBolt, title: 'Fast Processing', desc: 'Generate your photos instantly. No waiting in line or processing delays.' },
  { icon: FaShieldAlt, title: 'Privacy Friendly', desc: 'Everything happens in your browser. We never upload or store your photos.' },
  { icon: FaCloudUploadAlt, title: 'No Upload Required', desc: 'Process directly on your device. Faster and more secure than cloud tools.' },
  { icon: FaWifi, title: 'Works Offline', desc: 'Once loaded, you can use the generator completely offline without internet.' },
  { icon: FaImages, title: 'Multiple Formats', desc: 'Support for passports, visas, ID cards, and custom sizes for any country.' },
  { icon: FaMedal, title: 'Professional Results', desc: 'Get studio-quality print-ready layouts and digital exports instantly.' },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose <span className="text-primary">Passport-Sathi</span>?</h2>
          <p className="text-subtext text-lg">Premium features without the premium price tag.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300 border-t border-t-white/10 glow-effect"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 border border-primary/30 shadow-[0_0_15px_rgba(79,70,229,0.2)]">
                <feat.icon className="text-2xl text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
              <p className="text-subtext leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
