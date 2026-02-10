import { Hero } from '@/components/hero';
import { Menu } from '@/components/menu';
import { Reservations } from '@/components/reservations';
import { Awards } from '@/components/awards';
import { Navigation } from '@/components/navigation';

export default function Home() {
  return (
    <main className="overflow-x-hidden scroll-smooth">
      <Navigation />
      <Hero />
      <Menu />
      <Reservations />
      <Awards />
    </main>
  );
}
