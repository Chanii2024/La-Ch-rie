import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const containerRef = useRef(null);
    const parallaxRef1 = useRef(null);
    const parallaxRef2 = useRef(null);
    const parallaxRef3 = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax effect for floating images
            gsap.to(parallaxRef1.current, {
                y: -100,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });

            gsap.to(parallaxRef2.current, {
                y: 150,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });

            gsap.to(parallaxRef3.current, {
                y: -50,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });

            // Text reveal on scroll
            gsap.from('.about-text', {
                opacity: 0,
                y: 50,
                duration: 1.5,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.about-text',
                    start: 'top 80%',
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative py-20 md:py-32 px-6 overflow-hidden bg-cream">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">

                    {/* Left Side: Floating Image Grid */}
                    <div className="w-full md:w-1/2 relative h-[400px] md:h-[600px]">
                        {/* Primary Image Placeholder */}
                        <div
                            ref={parallaxRef1}
                            className="absolute top-0 left-0 w-2/3 aspect-[4/5] bg-rose/10 rounded-lg overflow-hidden shadow-2xl z-20"
                        >
                            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop" alt="Baking Craft" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-charcoal/5"></div>
                        </div>

                        {/* Secondary Image Placeholder */}
                        <div
                            ref={parallaxRef2}
                            className="absolute top-10 md:top-20 right-0 w-1/2 aspect-square bg-rose/5 rounded-lg overflow-hidden shadow-xl z-10"
                        >
                            <img src="https://images.unsplash.com/photo-1516054575922-f0b8eeadec1a?q=80&w=800&auto=format&fit=crop" alt="Spices" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-charcoal/5"></div>
                        </div>

                        {/* Tertiary Detail Placeholder */}
                        <div
                            ref={parallaxRef3}
                            className="absolute bottom-0 left-10 md:left-1/4 w-1/3 aspect-[3/4] bg-charcoal/5 rounded-lg overflow-hidden shadow-lg z-30 border-4 md:border-8 border-cream"
                        >
                            <img src="https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800&auto=format&fit=crop" alt="Cake Texture" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* Right Side: Narrative */}
                    <div className="w-full md:w-1/2 about-text text-center md:text-left">
                        <h2 className="text-sm uppercase tracking-[0.5em] text-rose mb-6 md:mb-8">Our Narrative</h2>
                        <h3 className="text-3xl md:text-6xl font-serif italic text-charcoal leading-tight mb-8 md:mb-10">
                            Roots in Sri Lanka, <br />
                            Heart in Sydney.
                        </h3>
                        <div className="space-y-6 text-charcoal/80 font-light leading-relaxed text-lg">
                            <p>
                                La Chérie was born from a heritage rich in exotic spices and the warmth of a tropical kitchen. Growing up in Sri Lanka, baking wasn't just a hobby—it was a sensory journey through vanilla-laden air and sun-drenched verandas.
                            </p>
                            <p>
                                Today, that same passion is infused into every whisk and fold here in Sydney. We believe in the "slow-bake" philosophy: sourcing only the finest cream, the richest chocolates, and the most fragrant vanilla to create treats that don't just taste premium—they tell a story.
                            </p>
                            <div className="pt-8">
                                <div className="flex items-center space-x-4 italic font-serif text-xl border-l-2 border-rose pl-6">
                                    "Baking is my love language. Every cake is a letter written with flour and sugar."
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
