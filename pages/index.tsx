import TopBar from '../components/TopBar';
import MainMenu from '../components/MainMenu';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Prices from '../components/Prices';
import LocationMap from '../components/LocationMap';
import Testimonials from '../components/Testimonials';
import BottomBar from '../components/BottomBar';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="bg-secondary min-h-screen flex flex-col relative">
      <TopBar />
      <MainMenu />
      <main className="flex-1 flex flex-col">
        <section id="hero" className="bg-gradient-to-b from-clinicblue.light/60 to-transparent">
          <Hero />
        </section>
        <section id="services" className="bg-white/60">
          <Services />
        </section>
        <section id="prices" className="bg-gradient-to-b from-white to-clinicblue.light/40">
          <Prices />
        </section>
        <section id="location" className="bg-white/70">
          <LocationMap />
        </section>
        <section id="testimonials" className="bg-gradient-to-b from-clinicblue.light/40 to-transparent">
          <Testimonials />
        </section>
      </main>
      <Footer />
      <BottomBar />
    </div>
  );
}
