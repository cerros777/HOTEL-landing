import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Suites from './components/Suites';
import Experiences from './components/Experiences';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Twilight from './components/Twilight';
import Reserve from './components/Reserve';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-sand-50 text-ocean-700 antialiased overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Suites />
        <Experiences />
        <Gallery />
        <Testimonials />
        <Twilight />
        <Reserve />
      </main>
      <Footer />
    </div>
  );
}
