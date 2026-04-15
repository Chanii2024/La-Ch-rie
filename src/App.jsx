import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Craft from './components/Craft';
import OrderForm from './components/OrderForm';
import Testimonials from './components/Testimonials';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef(null);
  const [cart, setCart] = useState([]);

  const toggleCartItem = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-animate="fade-up"]').forEach((el) => {
        gsap.from(el, {
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-cream text-charcoal selection:bg-rose selection:text-cream">
      <Header cartCount={cart.length} />

      <main>
        <Hero />
        <About />
        <Menu onToggleCart={toggleCartItem} cart={cart} />
        <Craft />
        <Gallery />
        <Testimonials />
        <OrderForm cartItems={cart} onRemoveItem={(id) => toggleCartItem({ id })} />

        <section className="py-32 px-6 bg-charcoal text-cream overflow-hidden">
          <div className="container mx-auto text-center">
            <div data-animate="fade-up" className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-sm border border-rose/30 px-6 py-2 rounded-full inline-block uppercase tracking-[0.5em] text-rose">Final Note</h2>
              <h3 className="text-4xl md:text-6xl font-serif italic leading-tight">
                Made for the <span className="text-rose">sweetest</span> <br />
                moments in life.
              </h3>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
