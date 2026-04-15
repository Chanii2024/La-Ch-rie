import React, { useState, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const MENU_DATA = [
    {
        id: 1,
        name: 'Midnight Velvet',
        category: 'Love Cakes',
        price: 'From $85',
        notes: 'Dark cocoa, Sri Lankan vanilla, gold leaf finish.',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'Chai Bliss Cookies',
        category: 'Cookies',
        price: '$45 / Dozen',
        notes: 'Infused with cardamom, cloves, and brown butter.',
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'The Rose Garden',
        category: 'Love Cakes',
        price: 'From $95',
        notes: 'Pistachio sponge with organic rosewater cream.',
        image: 'https://images.unsplash.com/photo-1562231759-7e3199fe31ce?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 4,
        name: 'Bespoke Celebration',
        category: 'Custom',
        price: 'Quote Only',
        notes: 'Tailored designs for your most cherished milestones.',
        image: 'https://images.unsplash.com/photo-1535254973040-607b474cb80d?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 5,
        name: 'Pearl Macarons',
        category: 'Cookies',
        price: '$35 / Set',
        notes: 'Iridescent shell with a sea-salt caramel heart.',
        image: 'https://images.unsplash.com/photo-1559181567-c3190cb9959b?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 6,
        name: 'Golden Ceylon Tart',
        category: 'Custom',
        price: 'From $65',
        notes: 'Honey-glaze with hints of native Ceylon cinnamon.',
        image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=800&auto=format&fit=crop'
    }
];

const Menu = ({ onToggleCart, cart }) => {
    const [filter, setFilter] = useState('All');
    const containerRef = useRef(null);

    const categories = ['All', 'Love Cakes', 'Cookies', 'Custom'];

    const filteredData = filter === 'All'
        ? MENU_DATA
        : MENU_DATA.filter(item => item.category === filter);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.menu-item', {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.menu-grid',
                    start: 'top 80%',
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, [filter]);

    return (
        <section id="menu" ref={containerRef} className="py-20 md:py-32 px-6 bg-cream">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 md:mb-16 gap-10 md:gap-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-sm uppercase tracking-[0.5em] text-rose mb-4 md:mb-6">The Collection</h2>
                        <h3 className="text-3xl md:text-6xl font-serif italic text-charcoal leading-tight">Artisanal Menu</h3>
                    </div>

                    <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`text-[10px] md:text-xs uppercase tracking-widest transition-all duration-300 pb-2 border-b-2 ${filter === cat ? 'text-charcoal border-rose' : 'text-charcoal/40 border-transparent hover:text-charcoal'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="menu-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {filteredData.map((item) => {
                        const isInCart = cart.some(cartItem => cartItem.id === item.id);
                        return (
                            <div
                                key={item.id}
                                className="menu-item group"
                            >
                                <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-rose/5 rounded-sm">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-8">
                                        <p className="text-cream text-center text-sm font-light leading-relaxed italic mb-6">
                                            "{item.notes}"
                                        </p>
                                        <button
                                            onClick={() => onToggleCart(item)}
                                            className={`flex items-center space-x-2 px-6 py-2 rounded-full text-[10px] uppercase tracking-widest transition-all duration-300 ${isInCart ? 'bg-rose text-cream' : 'bg-cream text-charcoal hover:bg-rose hover:text-cream'
                                                }`}
                                        >
                                            {isInCart ? <><Check size={12} /> <span>Added</span></> : <><ShoppingBag size={12} /> <span>Add to Selection</span></>}
                                        </button>
                                    </div>
                                    <div className="absolute top-4 right-4 bg-cream/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-widest text-charcoal">
                                        {item.category}
                                    </div>
                                </div>

                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-xl font-serif italic text-charcoal tracking-tight">
                                            {item.name}
                                        </h4>
                                        <p className="text-[10px] uppercase tracking-widest text-rose mt-1">Signature Selection</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-sm font-light text-charcoal/60 block">{item.price}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-32 p-12 bg-charcoal text-cream text-center rounded-sm">
                    <h4 className="text-2xl md:text-3xl font-serif italic mb-6">Seeking something truly unique?</h4>
                    <p className="text-cream/60 font-light mb-8 max-w-md mx-auto">
                        Our custom creations are designed to reflect your personal story and aesthetic. Let's collaborate.
                    </p>
                    <a href="#order" className="text-xs uppercase tracking-[0.3em] border-b border-rose pb-2 hover:text-rose transition-colors inline-block">
                        Begin Your Custom Order
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Menu;
