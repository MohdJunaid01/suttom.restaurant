'use client';

import { useEffect, useState } from 'react';

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-background"
    >
      {/* Background image with vignette effect */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="h-full w-full bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1600&h=900&fit=crop")',
          }}
        >
          {/* Dark vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/30 via-transparent to-background/30" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <h1
          className={`font-serif text-5xl md:text-7xl font-light tracking-widest text-white transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          SUTTON
        </h1>
        <p
          className={`mt-4 font-serif text-2xl md:text-3xl font-light tracking-wide text-accent transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          STEAKHOUSE
        </p>
        <div
          className={`mt-8 h-px w-12 bg-accent transition-all duration-1000 delay-500 ${
            isLoaded ? 'w-20 opacity-100' : 'w-0 opacity-0'
          }`}
        />
        <p
          className={`mt-8 text-sm md:text-base text-muted-foreground tracking-widest transition-all duration-1000 delay-700 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          PREMIUM FINE DINING EXPERIENCE
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs text-muted-foreground tracking-widest uppercase">Scroll</p>
          <div className="animate-pulse">
            <svg
              className="w-5 h-5 text-accent"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
