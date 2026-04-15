import React, { useState, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';
import emailjs from '@emailjs/browser';

const OrderForm = ({ cartItems, onRemoveItem }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        occasion: 'Love Cakes',
        date: '',
        details: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const containerRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSending(true);

        const itemsString = cartItems.length > 0
            ? cartItems.map(item => item.name).join(', ')
            : 'None (Purely Custom Request)';

        const templateParams = {
            from_name: formData.name,
            from_email: formData.email,
            occasion: formData.occasion,
            date: formData.date,
            details: formData.details,
            selected_items: itemsString,
            to_email: 'rinishap@yahoo.com'
        };

        try {
            // Send both Internal Notification to Aunt and Gratitude Note to Customer
            await Promise.all([
                emailjs.send(
                    'service_8dck3uc',
                    'template_v0g29xm', // Layout for Aunt
                    templateParams,
                    'IZY5Xz4QtdZKCwXLP'
                ),
                emailjs.send(
                    'service_8dck3uc',
                    'template_7swds4q', // Gratitude Note for Customer
                    templateParams,
                    'IZY5Xz4QtdZKCwXLP'
                )
            ]);

            setIsSubmitted(true);
            gsap.fromTo('.success-message',
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }
            );
        } catch (error) {
            console.error('EmailJS Error:', error);
            alert('Something went wrong while sending your inquiry. Please try again or email us directly.');
        } finally {
            setIsSending(false);
        }
    };

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.order-content > *', {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 70%',
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="order" ref={containerRef} className="py-20 md:py-32 px-6 bg-cream border-t border-rose/10">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row gap-16 md:gap-20">

                    {/* Left Column: Context & Promise */}
                    <div className="w-full lg:w-1/3 order-content space-y-10 md:space-y-12 text-center md:text-left">
                        <div>
                            <h2 className="text-[10px] md:text-sm uppercase tracking-[0.5em] text-rose mb-4 md:mb-6">Inquiry</h2>
                            <h3 className="text-3xl md:text-6xl font-serif italic text-charcoal">The Concierge</h3>
                        </div>

                        <div className="space-y-6 text-charcoal/70 font-light leading-relaxed">
                            <p>
                                As a boutique home bakery, we only take a limited number of commissions each month to ensure every creation receives our undivided attention.
                            </p>
                            <p>
                                Please share your vision with us, and we will get back to you within 48 hours to discuss flavors, design, and availability.
                            </p>
                        </div>

                        <div className="pt-8 space-y-4">
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase tracking-widest text-rose mb-1">Based In</span>
                                <span className="text-charcoal italic font-serif text-lg">Sydney, Australia</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase tracking-widest text-rose mb-1">Direct Contact</span>
                                <span className="text-charcoal italic font-serif text-lg">+61 451 893 634</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: The Form */}
                    <div className="w-full lg:w-2/3 order-content">
                        {!isSubmitted ? (
                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">

                                {/* Selected Items Display */}
                                {cartItems.length > 0 && (
                                    <div className="md:col-span-2 bg-rose/5 p-6 rounded-sm border border-rose/10 mb-4">
                                        <h4 className="text-[10px] uppercase tracking-widest text-rose mb-4">Your current selection:</h4>
                                        <div className="flex flex-wrap gap-3">
                                            {cartItems.map((item) => (
                                                <div key={item.id} className="flex items-center space-x-2 bg-cream px-3 py-1 rounded-full border border-rose/20">
                                                    <span className="text-xs font-serif italic text-charcoal">{item.name}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => onRemoveItem(item.id)}
                                                        className="text-rose hover:text-charcoal transition-colors"
                                                    >
                                                        <X size={12} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="flex flex-col space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 ml-1">Your Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="bg-transparent border-b border-charcoal/10 py-4 focus:border-rose outline-none transition-colors font-light text-charcoal"
                                        placeholder="Enter your name"
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>

                                <div className="flex flex-col space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        className="bg-transparent border-b border-charcoal/10 py-4 focus:border-rose outline-none transition-colors font-light text-charcoal"
                                        placeholder="hello@example.com"
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>

                                <div className="flex flex-col space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 ml-1">Inquiry Type</label>
                                    <select
                                        className="bg-transparent border-b border-charcoal/10 py-4 focus:border-rose outline-none transition-colors font-light text-charcoal appearance-none cursor-pointer"
                                        onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                                        defaultValue={cartItems.length > 0 ? "Items from Collection" : "Custom Commission"}
                                    >
                                        <option>Items from Collection</option>
                                        <option>Purely Custom</option>
                                        <option>Event/Wedding</option>
                                    </select>
                                </div>

                                <div className="flex flex-col space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 ml-1">Desired Date</label>
                                    <input
                                        type="date"
                                        required
                                        className="bg-transparent border-b border-charcoal/10 py-4 focus:border-rose outline-none transition-colors font-light text-charcoal"
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    />
                                </div>

                                <div className="md:col-span-2 flex flex-col space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 ml-1">The Vibe & Details</label>
                                    <textarea
                                        rows="4"
                                        className="bg-transparent border-b border-charcoal/10 py-4 focus:border-rose outline-none transition-colors font-light text-charcoal resize-none"
                                        placeholder={cartItems.length > 0 ? "Tell us about any customizations for these items..." : "Describe your vision, flavors, and requirements..."}
                                        onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                                    ></textarea>
                                </div>

                                <div className="md:col-span-2 pt-8">
                                    <button
                                        type="submit"
                                        disabled={isSending}
                                        className={`w-full md:w-max bg-charcoal text-cream px-12 py-5 rounded-sm uppercase tracking-[0.3em] text-xs transition-all duration-500 shadow-xl ${isSending ? 'opacity-50 cursor-not-allowed' : 'hover:bg-rose'}`}
                                    >
                                        {isSending ? 'Sending Inquiry...' : 'Send Concierge Inquiry'}
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="success-message flex flex-col items-center justify-center h-full py-20 text-center space-y-6">
                                <div className="w-20 h-20 bg-rose/10 rounded-full flex items-center justify-center mb-4">
                                    <span className="text-rose text-3xl">✓</span>
                                </div>
                                <h4 className="text-4xl font-serif italic text-charcoal">Yours, gratefully.</h4>
                                <p className="text-charcoal/60 font-light max-w-sm">
                                    Thank you, {formData.name}. Your selection has been received. We will carefully review your request and reach out within 48 hours.
                                </p>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="text-[10px] uppercase tracking-widest text-rose border-b border-rose pb-1 pt-4"
                                >
                                    Send another request
                                </button>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default OrderForm;
