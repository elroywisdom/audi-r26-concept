import HeroCinematic from './components/HeroCinematic';
import Vision from './components/Vision';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import Preloader from './components/Preloader'; // Import it

export default function Home() {
  return (
    <main>
      <Preloader /> {/* Sits at the top */}
      <HeroCinematic />
      <Vision />
      <Gallery />
      <Footer />
    </main>
  );
}