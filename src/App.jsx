import { Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react';
import Hero from "./components/hero";
import Navigation from "./components/Navigation";
import About from "./components/About";
import Beauty from "./components/Beauty";
import Discover from "./components/Discover";
import Products from "./components/Products";
import Shop from "./components/Shop";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      return;
    }

    const id = location.hash.replace('#', '');
    const el = document.getElementById(id);
    if (!el) {
      return;
    }

    // Allow the route to render first
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [location.pathname, location.hash]);

  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function HomePage() {
  return (
    <div>
      <Hero />
      <About />
      <Beauty />
      <Discover />
      <Products />
      <Contact />
      <Footer />
    </div>
  );
}

function ShopPage() {
  return (
    <div>
      <Shop />
    </div>
  );
}

function App() {
  const [showHeader, setShowHeader] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Only observe hero on homepage
    if (location.pathname !== '/') {
      setShowHeader(true);
      return;
    }

    const hero = document.getElementById("home");
    if (!hero) {
      setShowHeader(true);
      return;
    }

    const observer = new window.IntersectionObserver(
      ([entry]) => {
        // Header appears only when hero is completely out of view
        setShowHeader(entry.intersectionRatio === 0);
      },
      { threshold: [0, 0.1, 0.5, 1] }
    );
    
    observer.observe(hero);
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <>
      <Navigation showHeader={showHeader} />
      <ScrollToHash />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
      </Routes>
    </>
  );
}

export default App;