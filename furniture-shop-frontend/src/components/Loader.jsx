import React from 'react';
import { Sparkles } from 'lucide-react';

const Loader = ({ size = 'medium', showText = true }) => {
  const sizeConfigs = {
    small: { container: 'w-12 h-12', inner: 'w-8 h-8', icon: 'w-4 h-4', text: 'text-[10px]' },
    medium: { container: 'w-20 h-20', inner: 'w-14 h-14', icon: 'w-6 h-6', text: 'text-xs' },
    large: { container: 'w-28 h-28', inner: 'w-20 h-20', icon: 'w-9 h-9', text: 'text-sm' }
  };

  const config = sizeConfigs[size] || sizeConfigs.medium;

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      {/* Scope scoping custom loading animations */}
      <style>{`
        @keyframes spin-cw {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes spin-ccw {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(-360deg); }
        }
        @keyframes pulse-icon {
          0%, 100% { transform: scale(0.85); opacity: 0.5; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes text-glow {
          0%, 100% { opacity: 0.6; text-shadow: 0 0 5px rgba(212, 160, 88, 0.2); }
          50% { opacity: 1; text-shadow: 0 0 15px rgba(212, 160, 88, 0.6); }
        }
        .animate-spin-cw {
          animation: spin-cw 2s linear infinite;
        }
        .animate-spin-ccw {
          animation: spin-ccw 1.2s linear infinite;
        }
        .animate-pulse-icon {
          animation: pulse-icon 1.8s ease-in-out infinite;
        }
        .animate-text-glow {
          animation: text-glow 2s ease-in-out infinite;
        }
      `}</style>

      {/* Spinner Stack */}
      <div className="relative flex items-center justify-center">
        {/* Outer Ring - Clockwise */}
        <div className={`${config.container} rounded-full border-2 border-transparent border-t-wood-500 border-b-wood-500 animate-spin-cw`}></div>
        
        {/* Inner Ring - Counter-Clockwise */}
        <div className={`absolute ${config.inner} rounded-full border-2 border-transparent border-l-primary-500 border-r-primary-500 animate-spin-ccw`}></div>
        
        {/* Center Pulsing Icon */}
        <div className={`absolute text-wood-400 animate-pulse-icon`}>
          <Sparkles className={config.icon} />
        </div>
      </div>

      {/* Floating loading text */}
      {showText && (
        <span className={`${config.text} text-wood-400 font-semibold tracking-widest uppercase animate-text-glow`}>
          Crafting Excellence...
        </span>
      )}
    </div>
  );
};

export default Loader;
