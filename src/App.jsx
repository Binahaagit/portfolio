import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import TechJourney from "./components/TechJourney";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="grain relative min-h-screen">
      <Nav />
      <main className="md:pl-16 lg:pl-20 pt-14 md:pt-0">
        <Hero />
        <About />
        <Work />
        <TechJourney />
        <Experience />
        <Achievements />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
