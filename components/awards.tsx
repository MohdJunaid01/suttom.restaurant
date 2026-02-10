'use client';

const awards = [
  {
    title: 'Michelin Star',
    description: 'Fine Dining Excellence',
    year: '2023',
  },
  {
    title: 'James Beard Award',
    description: 'Best Steakhouse',
    year: '2023',
  },
  {
    title: 'Zagat Excellence',
    description: 'Top Rated in Fine Dining',
    year: '2024',
  },
  {
    title: 'Wine Spectator',
    description: 'Award of Excellence',
    year: '2023',
  },
];

export function Awards() {
  return (
    <section id="awards" className="min-h-screen bg-background py-24 px-4 scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="hover-underline font-serif text-5xl md:text-6xl font-light tracking-widest text-foreground mb-4">
            ACCOLADES
          </h2>
          <div className="w-20 h-px bg-accent mx-auto" />
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {awards.map((award, index) => (
            <div
              key={index}
              className="group relative p-8 border border-border hover:border-accent transition-colors duration-300"
            >
              {/* Corner accent */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                <div className="text-accent text-sm font-serif tracking-widest mb-2">
                  {award.year}
                </div>
                <h3 className="font-serif text-2xl font-light tracking-wide text-foreground mb-2">
                  {award.title}
                </h3>
                <p className="text-muted-foreground text-sm">{award.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-20 border-t border-border">
          <div className="text-center py-8">
            <div className="text-4xl font-serif text-accent mb-3">✓</div>
            <h4 className="font-serif text-lg font-light text-foreground mb-2">
              Premium Sourcing
            </h4>
            <p className="text-sm text-muted-foreground">
              Exclusively sourced from top-tier beef purveyors worldwide
            </p>
          </div>

          <div className="text-center py-8">
            <div className="text-4xl font-serif text-accent mb-3">✓</div>
            <h4 className="font-serif text-lg font-light text-foreground mb-2">
              Master Chefs
            </h4>
            <p className="text-sm text-muted-foreground">
              Trained in classical French technique and fine dining traditions
            </p>
          </div>

          <div className="text-center py-8">
            <div className="text-4xl font-serif text-accent mb-3">✓</div>
            <h4 className="font-serif text-lg font-light text-foreground mb-2">
              Service Excellence
            </h4>
            <p className="text-sm text-muted-foreground">
              Refined hospitality with attention to every detail
            </p>
          </div>

          {/* Contact block placed to the right of Service Excellence on md+ */}
          <div className="text-center md:text-right py-8">
            <h4 className="font-serif text-lg font-light text-foreground mb-2">Contact</h4>
            <p className="text-sm text-muted-foreground">
              123 Steakhouse Ave, Suite 5<br />
              Springfield, CA 94107
            </p>
            <p className="mt-3 text-sm">
              Phone: <a href="tel:+1234567890" className="text-accent">+1 (234) 567-890</a>
            </p>
            <p className="text-sm">
              Email: <a href="mailto:info@steakhouse.com" className="text-accent">info@steakhouse.com</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
