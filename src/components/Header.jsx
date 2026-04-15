import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';

const Header = ({ cartCount }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Menu', href: '#menu' },
        { name: 'Story', href: '#' },
        { name: 'Gallery', href: '#' },
        { name: 'Order', href: '#order' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-header py-4' : 'bg-transparent py-4 md:py-6'
                }`}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                {/* Logo - Left Side */}
                <div className="flex-shrink-0 mr-4 lg:mr-8">
                    <img
                        src="/La Chérie - Logo.png"
                        alt="La Chérie Logo"
                        className="w-12 h-12 md:w-16 md:h-16 object-contain"
                    />
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden text-charcoal"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
                </button>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8 flex-1 justify-end pr-12">
                    {navLinks.slice(0, 2).map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm uppercase tracking-widest text-charcoal hover:text-rose transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                </nav>

                {/* Branding - Centered */}
                <div className="flex-shrink-0 text-center">
                    <h1 className="text-3xl md:text-4xl font-serif italic tracking-tighter text-charcoal leading-none">
                        La Chérie
                    </h1>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-rose mt-1">Home Bakery</p>
                </div>

                {/* Desktop Navigation Continued */}
                <nav className="hidden md:flex items-center space-x-8 flex-1 justify-start pl-12">
                    {navLinks.slice(2).map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm uppercase tracking-widest text-charcoal hover:text-rose transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                </nav>

                {/* Cart Icon */}
                <div className="flex items-center space-x-4">
                    <a href="#order" className="text-charcoal hover:text-rose transition-colors relative">
                        <ShoppingBag size={20} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-rose text-cream text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {cartCount}
                            </span>
                        )}
                    </a>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute top-full left-0 w-full bg-cream shadow-xl transition-all duration-300 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}>
                <nav className="flex flex-col p-6 space-y-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-lg font-serif text-charcoal hover:text-rose"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Header;
