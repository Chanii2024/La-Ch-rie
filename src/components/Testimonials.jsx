import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
    {
        id: 1,
        content: "The Midnight Velvet was not just a cake, it was a centerpiece of conversation. The subtle hint of Sri Lankan vanilla is unlike anything I've tasted in Sydney.",
        author: "Sarah J.",
        location: "Paddington, NSW",
        event: "Wedding Anniversary"
    },
    {
        id: 2,
        content: "La Chérie brings a level of artisanal precision that is rare. Every cookie felt handcrafted with such care. Truly the city's best kept secret.",
        author: "Michael R.",
        location: "Surry Hills, Sydney",
        event: "Bespoke Gift Set"
    },
    {
        id: 3,
        content: "From the first inquiry to the delivery, the experience was seamless. The Rose Garden cake was breathtaking—minimalist, elegant, and incredibly delicious.",
        author: "Elena W.",
        location: "Mosman",
        event: "Birthday Celebration"
    }
];

const Testimonials = () => {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.testimonial-card', {
                opacity: 0,
                y: 40,
                duration: 1.2,
                stagger: 0.3,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 70%',
                }
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-20 md:py-32 px-6 bg-cream">
            <div className="container mx-auto">
                <div className="text-center mb-16 md:mb-20">
                    <h2 className="text-sm uppercase tracking-[0.5em] text-rose mb-4 md:mb-6">Kind Words</h2>
                    <h3 className="text-3xl md:text-6xl font-serif italic text-charcoal">Love Letters</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
                    {TESTIMONIALS.map((item) => (
                        <div key={item.id} className="testimonial-card flex flex-col items-center text-center space-y-8">
                            <div className="text-rose text-4xl font-serif">“</div>
                            <p className="text-lg text-charcoal/80 font-light leading-relaxed italic px-4">
                                {item.content}
                            </p>
                            <div className="w-8 h-px bg-rose/30"></div>
                            <div className="space-y-1">
                                <h4 className="text-charcoal font-serif italic text-xl">{item.author}</h4>
                                <p className="text-[10px] uppercase tracking-widest text-rose">
                                    {item.event} — {item.location}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-24 text-center">
                    <p className="text-xs uppercase tracking-[0.4em] text-charcoal/30 flex items-center justify-center space-x-4">
                        <span className="w-12 h-px bg-charcoal/10"></span>
                        <span>Handmade with Love in Sydney</span>
                        <span className="w-12 h-px bg-charcoal/10"></span>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
