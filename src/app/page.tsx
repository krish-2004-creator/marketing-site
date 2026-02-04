import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import CallToAction from '@/components/CallToAction';

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Testimonials />
      <CallToAction />
    </main>
  );
}
