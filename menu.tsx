'use client';

const menuItems = [
  {
    name: 'Prime Ribeye',
    description: 'Dry-aged 28 days, butter-basted with thyme',
    price: '$65',
  },
  {
    name: 'Wagyu New York Strip',
    description: 'A5 Japanese Wagyu, marbled perfection',
    price: '$72',
  },
  {
    name: 'Filet Mignon',
    description: 'Tender center cut, finished with cognac reduction',
    price: '$68',
  },
  {
    name: 'Porterhouse',
    description: 'The king of steaks, bone-in and magnificent',
    price: '$75',
  },
  {
    name: 'Tomahawk Ribeye',
    description: 'Spectacular 36oz center cut, served for two',
    price: '$120',
  },
  {
    name: 'Grilled Lamb Chops',
    description: 'Herb-crusted, served with rosemary jus',
    price: '$54',
  },
];

export function Menu() {
  return (
    <section id="menu" className="min-h-screen bg-background py-24 px-4 scroll-mt-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-5xl md:text-6xl font-light tracking-widest text-foreground mb-4">
            MENU
          </h2>
          <div className="w-20 h-px bg-accent mx-auto" />
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {menuItems.map((item, index) => (
            <div key={index} className="group">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-serif text-xl font-light tracking-wide text-foreground">
                  {item.name}
                </h3>
                <span className="font-serif text-lg text-accent ml-4 flex-shrink-0">
                  {item.price}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                {item.description}
              </p>
              <div className="h-px bg-border opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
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
