'use client';

import React from "react"

import { useEffect, useState } from 'react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Awards', href: '#awards' },
];

export function Navigation() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsVisible(currentScrollY < lastScrollY || currentScrollY < 100);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      {/* Glassmorphic bar */}
      <div className="backdrop-blur-md bg-background/50 border-t border-border/30">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
          {/* Logo/Brand */}
          <div className="font-serif text-sm tracking-widest text-accent">SUTTON</div>

          {/* Navigation items */}
          <div className="flex gap-8 md:gap-12">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs md:text-sm tracking-widest uppercase text-muted-foreground hover:text-accent transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Contact CTA */}
          <a
            href="tel:+15551234567"
            className="px-6 py-2 border border-accent text-accent hover:bg-accent hover:text-accent-foreground text-xs md:text-sm tracking-widest uppercase transition-all duration-300"
          >
            Reserve
          </a>
        </div>
      </div>

      {/* Accent line at top */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
    </nav>
  );
}
