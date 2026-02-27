import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Shop from "./components/Shop";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Styles from "./components/Styles";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 } // Trigger when 60% of section is visible
    );

    sections.forEach(section => observer.observe(section));

    return () => sections.forEach(section => observer.unobserve(section));
  }, []);

  return (
    <div className="font-body bg-white text-gray-800">
      <div className="bg-black text-white text-sm py-2 text-center tracking-wide">
        Bookings & Enquiries: <span className="text-brand font-semibold">08028749394</span> | Open Daily 7AM – 8PM
      </div>

      <Header
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeSection={activeSection}
      />

      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Styles />
        <Shop />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;