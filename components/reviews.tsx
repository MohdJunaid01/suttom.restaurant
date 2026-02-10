'use client';

import { motion } from 'framer-motion';

const reviews = [
  {
    name: 'Sarah Mitchell',
    rating: 5,
    text: 'Absolutely exceptional steakhouse experience. The Prime Ribeye was perfectly aged and the service was impeccable.',
  },
  {
    name: 'James Chen',
    rating: 5,
    text: 'Best Wagyu I\'ve ever had. The marbling and tenderness were beyond my expectations. Highly recommended.',
  },
  {
    name: 'Elena Rodriguez',
    rating: 4,
    text: 'Outstanding menu and ambiance. The Filet Mignon was exquisite, though I wish there were more wine pairings available.',
  },
  {
    name: 'Marcus Thompson',
    rating: 5,
    text: 'SUTTON Steakhouse delivered on every promise. Every detail from plating to presentation was flawless.',
  },
  {
    name: 'Olivia Bennett',
    rating: 5,
    text: 'The Tomahawk Ribeye for two was a showstopper. Worth every penny for a special occasion.',
  },
  {
    name: 'David Park',
    rating: 4,
    text: 'Excellent steaks and professional service. The atmosphere is elegant and refined. Will definitely return.',
  },
  {
    name: 'Catherine Moore',
    rating: 5,
    text: 'A culinary masterpiece. The lamb chops were tender and perfectly seasoned. Truly a five-star experience.',
  },
  {
    name: 'Robert Williams',
    rating: 5,
    text: 'Finest steakhouse in the city. The quality of beef and cooking technique are unmatched.',
  },
  {
    name: 'Sophie Laurent',
    rating: 4,
    text: 'Exceptional dining. The food was impeccable, service attentive. A memorable evening indeed.',
  },
  {
    name: 'Alexander Stone',
    rating: 5,
    text: 'Premium beef, premium experience. SUTTON sets the standard for fine dining steakhouses.',
  },
  {
    name: 'Victoria Cross',
    rating: 5,
    text: 'Absolutely stunning. From the first course to dessert, everything was perfectly executed.',
  },
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`text-lg ${i < rating ? 'text-accent' : 'text-muted-foreground'}`}>
          ★
        </span>
      ))}
    </div>
  );
};

export function Reviews() {
  return (
    <section id="reviews" className="min-h-screen bg-secondary py-24 px-4 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="hover-underline font-serif text-5xl md:text-6xl font-light tracking-widest text-foreground mb-4">
            REVIEWS
          </h2>
          <div className="w-20 h-px bg-accent mx-auto" />
        </div>

        {/* Reviews Grid with scroll animation */}
        <div className="space-y-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: false, amount: 0.3 }}
              className={`p-6 bg-background rounded border border-border hover:border-accent transition-colors duration-300 ${
                index % 2 === 0 ? 'md:ml-0' : 'md:ml-auto md:max-w-2xl'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-serif text-lg text-foreground mb-1">{review.name}</h3>
                  <StarRating rating={review.rating} />
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">{review.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
