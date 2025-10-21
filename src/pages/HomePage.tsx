import React, { useEffect } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ThemeToggle } from '@/components/ThemeToggle';
import { RetroBackground } from '@/components/effects/RetroBackground';
import { Display } from '@/components/calculator/Display';
import { ButtonGrid } from '@/components/calculator/ButtonGrid';
import { useCalculator } from '@/hooks/useCalculator';
export function HomePage() {
  const { handleButtonClick } = useCalculator();
  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;
      // Prevent default for calculator keys
      if (/^[0-9+\-*/.=%]$/.test(key) || key === 'Enter' || key === 'Escape' || key === 'Backspace') {
        event.preventDefault();
      }
      // Map keyboard keys to calculator buttons
      if (/^[0-9.]$/.test(key)) {
        handleButtonClick(key);
      } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        handleButtonClick(key);
      } else if (key === 'Enter' || key === '=') {
        handleButtonClick('=');
      } else if (key === 'Escape') {
        handleButtonClick('AC');
      } else if (key === 'Backspace') {
        handleButtonClick('DEL');
      } else if (key === '%') {
        handleButtonClick('%');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleButtonClick]);
  return (
    <AppLayout>
      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <RetroBackground />
        <ThemeToggle className="absolute top-4 right-4 z-50" />
        {/* Calculator Card */}
        <div className="relative z-10 w-full max-w-md animate-scale-in">
          {/* Header */}
          <div className="text-center mb-8 space-y-2">
            <h1 className="text-5xl md:text-6xl font-pixel text-gradient-retro neon-glow animate-neon-pulse">
              RetroCalc
            </h1>
            <p className="text-sm md:text-base text-retro-cyan/80 font-retro">
              A Nostalgic Calculator Experience
            </p>
          </div>
          {/* Calculator Body */}
          <div
            className="rounded-3xl border-4 border-retro-cyan/50 p-6 md:p-8 shadow-neon-cyan"
            style={{
              background: 'linear-gradient(135deg, rgba(107, 70, 193, 0.9) 0%, rgba(85, 60, 154, 0.9) 100%)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <Display />
            <ButtonGrid onButtonClick={handleButtonClick} />
          </div>
          {/* Footer */}
          <div className="text-center mt-8 space-y-2">
            <p className="text-xs md:text-sm text-retro-cyan/60 font-retro">
              Use keyboard or click buttons
            </p>
            <p className="text-xs text-retro-magenta/60 font-retro">
              Built with ❤️ at Cloudflare
            </p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}