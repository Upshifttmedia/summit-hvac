import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import VoiceDemo from './components/VoiceDemo';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <VoiceDemo />
        <About />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
