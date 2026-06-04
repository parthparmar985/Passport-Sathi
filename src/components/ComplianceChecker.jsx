import React, { useState, useEffect } from 'react';
import { FaCheckCircle, FaExclamationTriangle, FaTimesCircle } from 'react-icons/fa';

export default function ComplianceChecker({ image }) {
  const [checks, setChecks] = useState([
    { id: 'face', label: 'Face Visible & Centered', status: 'pending' },
    { id: 'lighting', label: 'Even Lighting', status: 'pending' },
    { id: 'background', label: 'Plain Background', status: 'pending' },
    { id: 'quality', label: 'High Resolution', status: 'pending' },
  ]);

  useEffect(() => {
    if (image) {
      setChecks(prev => prev.map(c => ({ ...c, status: 'loading' })));
      
      const timer = setTimeout(() => {
        setChecks([
          { id: 'face', label: 'Face Visible & Centered', status: 'pass' },
          { id: 'lighting', label: 'Even Lighting', status: 'pass' },
          { id: 'background', label: 'Plain Background', status: 'warning' },
          { id: 'quality', label: 'High Resolution', status: 'pass' },
        ]);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [image]);

  if (!image) return null;

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold mb-4">Compliance Check</h3>
      <div className="space-y-3">
        {checks.map(check => (
          <div key={check.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
            <span className="text-sm font-medium">{check.label}</span>
            {check.status === 'pending' && <span className="w-5 h-5 rounded-full border-2 border-white/20 border-t-white animate-spin" />}
            {check.status === 'loading' && <span className="w-5 h-5 rounded-full border-2 border-primary border-t-transparent animate-spin" />}
            {check.status === 'pass' && <FaCheckCircle className="text-green-500 text-lg" />}
            {check.status === 'warning' && <FaExclamationTriangle className="text-yellow-500 text-lg" />}
            {check.status === 'fail' && <FaTimesCircle className="text-red-500 text-lg" />}
          </div>
        ))}
      </div>
      <p className="text-xs text-subtext mt-4 italic">
        *Checks are simulated for demo purposes based on standard ICAO guidelines.
      </p>
    </div>
  );
}
