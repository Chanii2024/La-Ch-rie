import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_IMAGES = [
    { id: 1, title: 'The Minimalist', tag: 'Wedding', src: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=1200&auto=format&fit=crop' },
    { id: 2, title: 'Botanical Whimsy', tag: 'Birthday', src: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1200&auto=format&fit=crop' },
    { id: 3, title: 'Modern Marble', tag: 'Engagement', src: 'https://images.unsplash.com/photo-1525130413817-d45c1d127c42?q=80&w=1200&auto=format&fit=crop' },
    { id: 4, title: 'Summer Citrus', tag: 'Seasonal', src: 'https://images.unsplash.com/photo-1505976378723-9726b54e9bb9?q=80&w=1200&auto=format&fit=crop' },
    { id: 5, title: 'Velvet Dreams', tag: 'Signature', src: 'https://images.unsplash.com/photo-1535141192574-5d4897c825a1?q=80&w=1200&auto=format&fit=crop' },
];

const Gallery = () => {
    const scrollRef = useRef(null);
    const containerRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const scrollContainer = scrollRef.current;
            const totalWidth = scrollContainer.scrollWidth;
            const windowWidth = window.innerWidth;

            gsap.to(scrollContainer, {
                x: () => -(totalWidth - windowWidth),
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: () => `+=${totalWidth}`,
                    scrub: 1,
                    pin: true,
                    anticipatePin: 1,
                }
            });

            // Character reveal for the gallery title
            gsap.from('.gallery-title', {
                opacity: 0,
                y: 40,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative overflow-hidden bg-charcoal h-screen flex flex-col justify-center">
            <div className="absolute top-10 md:top-20 left-6 md:left-20 z-10 gallery-title mt-10">
                <h2 className="text-[10px] md:text-sm uppercase tracking-[0.5em] text-rose mb-3 md:mb-4">Visual Diary</h2>
                <h3 className="text-3xl md:text-7xl font-serif italic text-cream leading-tight">The Gallery</h3>
            </div>

            <div
                ref={scrollRef}
                className="flex items-center space-x-6 md:space-x-12 px-6 md:px-20 h-[50vh] md:h-[60vh] mt-24 md:mt-20"
            >
                {GALLERY_IMAGES.map((item) => (
                    <div
                        key={item.id}
                        className="flex-shrink-0 w-[280px] md:w-[600px] h-full group relative overflow-hidden rounded-sm cursor-crosshair shadow-2xl"
                    >
                        <img
                            src={item.src}
                            alt={item.title}
                            className="w-full h-full object-cover grayscale md:grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 transform translate-y-0 md:translate-y-10 group-hover:translate-y-0 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all duration-500">
                            <p className="text-rose text-[8px] md:text-[10px] uppercase tracking-widest mb-2">{item.tag}</p>
                            <h4 className="text-cream text-xl md:text-3xl font-serif italic">{item.title}</h4>
                        </div>
                    </div>
                ))}

                {/* Closing Slide */}
                <div className="flex-shrink-0 w-[300px] md:w-[500px] h-full flex flex-col justify-center px-8 md:px-12 text-cream border-l border-cream/10 ml-6 md:ml-20">
                    <p className="text-rose text-xs md:text-sm font-light italic mb-6">"Every creation is a new canvas."</p>
                    <h4 className="text-2xl md:text-4xl font-serif italic mb-8">Ready to start yours?</h4>
                    <button className="text-left text-[10px] md:text-xs uppercase tracking-[0.4em] border-b border-rose pb-2 w-max hover:text-rose transition-colors">
                        Custom Enquiries
                    </button>
                </div>
            </div>

            {/* Scroll indicator for immersive feel */}
            <div className="absolute bottom-10 right-10 md:right-20 flex items-center space-x-4 opacity-40">
                <span className="text-[10px] uppercase tracking-widest text-cream">Scroll To Explore</span>
                <div className="w-20 h-px bg-cream/30"></div>
            </div>
        </section>
    );
};

export default Gallery;
