'use client';

import { useState } from 'react';
import { TypewriterEffectSmooth } from '@/components/ui/typewriter-effect';

const menuItems = [
  {
    name: 'Prime Ribeye',
    description: 'Dry-aged 28 days, butter-basted with thyme',
    price: '₹850',
    image: '/images/images.jpg',
    context: 'Our signature cut, aged to perfection with a rich, buttery flavor',
  },
  {
    name: 'Wagyu New York Strip',
    description: 'A5 Japanese Wagyu, marbled perfection',
    price: '₹950',
    image: '/images/images (1).jpg',
    context: 'Exceptionally marbled Japanese beef with an unparalleled tender texture',
  },
  {
    name: 'Filet Mignon',
    description: 'Tender center cut, finished with cognac reduction',
    price: '₹900',
    image: '/images/images (2).jpg',
    context: 'The most tender cut, delicately seasoned and seared to perfection',
  },
  {
    name: 'Porterhouse',
    description: 'The king of steaks, bone-in and magnificent',
    price: '₹1000',
    image: '/images/download.jpg',
    context: 'A combination of tenderloin and strip steak in one impressive cut',
  },
  {
    name: 'Tomahawk Ribeye',
    description: 'Spectacular 36oz center cut, served for two',
    price: '₹1000',
    image: '/images/download (1).jpg',
    context: 'An iconic presentation of prime beef, dramatic and delicious',
  },
  {
    name: 'Grilled Lamb Chops',
    description: 'Herb-crusted, served with rosemary jus',
    price: '₹650',
    image: '/images/download (2).jpg',
    context: 'Succulent lamb chops with aromatic herbs and savory reduction',
  },
];

export function Menu() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [showImage, setShowImage] = useState<number | null>(null);

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index);
    const timer = setTimeout(() => {
      setShowImage(index);
    }, 300);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    setShowImage(null);
  };

  return (
    <section id="menu" className="min-h-screen bg-background py-24 px-4 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="hover-underline font-serif text-5xl md:text-6xl font-light tracking-widest text-foreground mb-4">
            MENU
          </h2>
          <div className="w-20 h-px bg-accent mx-auto" />
        </div>

        {/* Menu Layout - Items on left, image/context on right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left side - Menu items */}
          <div className="space-y-8">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="group cursor-pointer pb-6 border-b border-border last:border-b-0"
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-xl font-light tracking-wide text-foreground group-hover:text-accent transition-colors duration-300">
                    {item.name}
                  </h3>
                  <span className="font-serif text-lg text-accent ml-4 flex-shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right side - Image and context preview */}
          <div className="hidden lg:flex flex-col items-center justify-start pt-4">
            {showImage !== null && (
              <div className="w-full transition-all duration-300 opacity-100">
                <img
                  src={menuItems[showImage].image}
                  alt={menuItems[showImage].name}
                  className="w-full h-96 object-cover rounded border-2 border-accent shadow-lg slide-in-from-left"
                />
                <div className="mt-6 p-4 bg-secondary rounded">
                  <h4 className="font-serif text-lg text-accent mb-4">
                    {menuItems[showImage].name}
                  </h4>
                  <TypewriterEffectSmooth
                    words={[{ text: menuItems[showImage].context, className: 'text-sm text-muted-foreground' }]}
                    className="text-sm"
                    cursorClassName="bg-accent"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-20 pt-12 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            All cuts served with seasonal vegetables and your choice of sauce
          </p>
        </div>
      </div>
    </section>
  );
}
