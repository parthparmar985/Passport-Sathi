import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

const faqs = [
  { question: 'Is my data secure?', answer: 'Yes, 100%. All photo processing happens locally in your browser. We never upload your images to any server or store any personal data.' },
  { question: 'What sizes are supported?', answer: 'We support standard sizes including 35x45mm (Europe/UK/Australia), 2x2 inch (US/India), and custom dimensions. You can select your required format in the generator.' },
  { question: 'Can I change the background color?', answer: 'Absolutely! Our built-in tools allow you to seamlessly change the background to white, blue, light gray, or any custom color required by your specific visa/passport guidelines.' },
  { question: 'Is it completely free?', answer: 'Yes! PassportAI is a free, ad-free tool built for the community. You can generate unlimited photos and print sheets.' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-subtext text-lg">Got questions? We've got answers.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`glass-card overflow-hidden transition-all duration-300 ${openIndex === idx ? 'border-primary/50' : 'border-white/5 hover:border-white/20'}`}
            >
              <button 
                className="w-full px-6 py-5 flex items-center justify-between text-left"
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                <FaChevronDown className={`text-subtext transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-primary' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-5 text-subtext leading-relaxed"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
