import React from 'react';
import { useCalculatorStore } from '@/store/calculatorStore';
export function Display() {
  const display = useCalculatorStore((state) => state.display);
  return (
    <div className="relative w-full h-24 md:h-32 mb-6 rounded-2xl overflow-hidden bg-black/40 border-4 border-retro-cyan/50 shadow-neon-cyan">
      {/* CRT scanlines effect */}
      <div className="scanlines absolute inset-0 pointer-events-none z-10" />
      {/* Display content */}
      <div className="relative h-full flex items-center justify-end px-6 py-4">
        <div
          className="font-retro text-4xl md:text-5xl lg:text-6xl text-retro-cyan neon-glow-cyan tracking-wider select-none"
          style={{
            textShadow: '0 0 10px #00FFFF, 0 0 20px #00FFFF, 0 0 30px #00FFFF',
          }}
        >
          {display}
        </div>
      </div>
      {/* CRT glow effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0, 255, 255, 0.1) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}