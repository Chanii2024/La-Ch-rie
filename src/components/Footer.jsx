import React from 'react';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-charcoal text-cream py-16 md:py-20 px-6 mt-20">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
                    {/* Column 1: Brand Bio */}
                    <div className="space-y-6 flex flex-col items-center md:items-start">
                        <h2 className="text-3xl font-serif italic mb-4">La Chérie</h2>
                        <p className="text-sm leading-relaxed text-cream/70 font-light max-w-xs focus:text-cream">
                            Crafting premium, bespoke treats from the heart of Sydney. Each creation is a blend of traditional artistry and modern elegance.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-rose transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="hover:text-rose transition-colors"><Facebook size={20} /></a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-serif italic text-rose">Information</h3>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-rose transition-colors">Our Process</a></li>
                            <li><a href="#" className="hover:text-rose transition-colors">Frequently Asked Questions</a></li>
                            <li><a href="#" className="hover:text-rose transition-colors">Shipping & Delivery</a></li>
                            <li><a href="#" className="hover:text-rose transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Product Categories */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-serif italic text-rose">Collection</h3>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-rose transition-colors">Love Cakes</a></li>
                            <li><a href="#" className="hover:text-rose transition-colors">Artisanal Cookies</a></li>
                            <li><a href="#" className="hover:text-rose transition-colors">Custom Creations</a></li>
                            <li><a href="#" className="hover:text-rose transition-colors">Seasonal Specials</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-serif italic text-rose">Reach Out</h3>
                        <ul className="space-y-4 text-sm flex flex-col items-center md:items-start">
                            <li className="flex items-center space-x-3 text-cream/70">
                                <MapPin size={16} className="text-rose" />
                                <span>Sydney Based, Australia</span>
                            </li>
                            <li className="flex items-center space-x-3 text-cream/70">
                                <Phone size={16} className="text-rose" />
                                <span>+61 451 893 634</span>
                            </li>
                            <li className="flex items-center space-x-3 text-cream/70">
                                <Mail size={16} className="text-rose" />
                                <span>rinishap@yahoo.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-cream/10 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-widest text-cream/40">
                    <p>© 2024 La Chérie Home Bakery. All rights reserved.</p>
                    <p>Designed with love in Sydney</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
