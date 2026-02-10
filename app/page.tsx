import { Hero } from '@/components/hero';
import { Menu } from '@/components/menu';
import { Reviews } from '@/components/reviews';
import { Awards } from '@/components/awards';
import { Navigation } from '@/components/navigation';

export default function Home() {
  return (
    <main className="overflow-x-hidden scroll-smooth">
      <Navigation />
      <Hero />
      <Menu />
      <Reviews />
      <Awards />
    </main>
  );
}
