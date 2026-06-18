import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import About from './sections/About';
import Events from './sections/Events';
import Speakers from './sections/Speakers';
import Sponsors from './sections/Sponsors';
import Schedule from './sections/Schedule';
import Legacy from './sections/Legacy';
import Register from './sections/Register';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="relative bg-[#010205] min-h-screen">
      <div className="noise-overlay" />
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Events />
      <Speakers />
      <Sponsors />
      <Schedule />
      <Legacy />
      <Register />
      <Footer />
    </div>
  );
}

export default App;
