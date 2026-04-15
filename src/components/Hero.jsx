import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const sectionRef = useRef(null);
    const headlineRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Character-by-character reveal (Simulating SplitText logic with manual spans for reliability)
            const text = headlineRef.current;
            const characters = text.innerText.split('');
            text.innerHTML = characters.map(char => `<span class="char inline-block">${char === ' ' ? '&nbsp;' : char}</span>`).join('');

            gsap.from('.char', {
                opacity: 0,
                y: 20,
                rotateX: -90,
                stagger: 0.05,
                duration: 1,
                ease: 'back.out(1.7)',
            });

            gsap.from('.hero-image', {
                scale: 1.2,
                opacity: 0,
                duration: 2,
                ease: 'power4.out',
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative min-h-[100svh] md:min-h-screen flex flex-col md:flex-row items-center overflow-hidden">
            {/* Left Side: Content */}
            <div className="w-full md:w-1/2 px-6 md:px-20 pt-32 pb-12 md:py-20 flex flex-col justify-center z-10">
                <p data-animate="fade-up" className="text-rose uppercase tracking-[0.4em] text-[10px] md:text-xs mb-6 fade-up">Established 2024</p>
                <h1
                    ref={headlineRef}
                    className="text-5xl md:text-7xl lg:text-8xl font-serif italic text-charcoal leading-[1.1] md:leading-[1] mb-8"
                >
                    Handcrafted Indulgence
                </h1>
                <p data-animate="fade-up" className="text-base md:text-lg text-charcoal/70 font-light max-w-md mb-10 fade-up">
                    Elevating the art of home baking with a touch of Sydney soul and artisanal precision.
                </p>
                <div data-animate="fade-up" className="fade-up">
                    <button className="group relative px-8 py-4 overflow-hidden border border-charcoal text-charcoal hover:text-cream transition-colors duration-500">
                        <span className="relative z-10 uppercase tracking-widest text-xs md:text-sm">View Collections</span>
                        <div className="absolute inset-0 bg-charcoal translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    </button>
                </div>
            </div>

            {/* Right Side: Image Placeholder */}
            <div className="w-full md:w-1/2 h-[50vh] md:h-screen relative overflow-hidden bg-rose/5">
                <div className="hero-image w-full h-full">
                    <img
                        src="https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=800&auto=format&fit=crop"
                        alt="Signature Cake"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-charcoal/5"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
