import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const INGREDIENTS = [
    {
        name: 'Ceylon Cinnamon',
        origin: 'Matara, Sri Lanka',
        description: 'Hand-peeled, "true" cinnamon with a delicate, sweet floral profile that transcends ordinary spices.',
        image: 'https://images.unsplash.com/photo-1599940824399-b87987cb5733?q=80&w=800&auto=format&fit=crop'
    },
    {
        name: 'Single-Origin Vanilla',
        origin: 'Madagascar / Sri Lanka',
        description: 'Aged vanilla beans scraped by hand, offering deep bourbon notes and an unmistakable aroma.',
        image: 'https://images.unsplash.com/photo-1628189831005-779836173070?q=80&w=800&auto=format&fit=crop'
    },
    {
        name: 'Organic Sydney Dairy',
        origin: 'New South Wales',
        description: 'Grass-fed cream and cultured butter sourced from local NSW farmers for a rich, silky texture.',
        image: 'https://images.unsplash.com/photo-1550583724-125581cc2a72?q=80&w=800&auto=format&fit=crop'
    }
];

const Craft = () => {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Animate the cards as they come into view
            gsap.from('.ingredient-card', {
                y: 100,
                opacity: 0,
                duration: 1.5,
                stagger: 0.3,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 70%',
                }
            });

            // Subtle parallax for images
            gsap.utils.toArray('.ingredient-img').forEach((img) => {
                gsap.to(img, {
                    y: -30,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: img,
                        start: 'top bottom',
                        scrub: true
                    }
                });
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="craft" ref={sectionRef} className="py-20 md:py-32 px-6 bg-cream">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row justify-between items-center md:items-start mb-16 md:mb-24 gap-8 md:gap-12 text-center md:text-left">
                    <div className="max-w-xl">
                        <h2 className="text-sm uppercase tracking-[0.5em] text-rose mb-4 md:mb-6">The Craft</h2>
                        <h3 className="text-3xl md:text-6xl font-serif italic text-charcoal leading-tight">
                            An obsession with <br />
                            <span className="text-rose">the origin.</span>
                        </h3>
                    </div>
                    <p className="text-base md:text-lg text-charcoal/60 font-light max-w-sm lg:pt-12 italic">
                        "Taste is built from the ground up. We don't just bake; we source stories."
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
                    {INGREDIENTS.map((item, index) => (
                        <div key={index} className="ingredient-card group">
                            <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-10 bg-rose/5">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="ingredient-img w-full h-full object-cover scale-110"
                                />
                                <div className="absolute inset-0 bg-charcoal/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase tracking-[0.4em] text-rose mb-2">{item.origin}</span>
                                    <h4 className="text-2xl font-serif italic text-charcoal">{item.name}</h4>
                                </div>
                                <div className="w-12 h-px bg-rose group-hover:w-24 transition-all duration-700"></div>
                                <p className="text-sm text-charcoal/70 font-light leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Sensory Detail Bridge */}
                <div className="mt-32 border-t border-rose/10 pt-20 flex flex-col items-center text-center">
                    <div className="max-w-2xl space-y-8 animate-pulse">
                        <p className="text-xs uppercase tracking-[0.5em] text-charcoal/40 italic">Inhale</p>
                        <p className="text-xl md:text-2xl font-serif italic text-charcoal/80">
                            Can you smell the cardamom and roasted butter yet?
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Craft;
