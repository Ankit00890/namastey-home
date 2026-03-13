import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'List Your Property', href: '#list' },
    { name: 'About us', href: '#about' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Facilities', href: '#facilities' },
    { 
      name: 'Services', 
      href: '#services', 
      hasDropdown: true,
      dropdownItems: [
        'Executive Stays',
        'Corporate Stay',
        'Hotels',
        'Medical Stay',
        'Short Stay',
        'Farm House',
        'Villa',
        'Vacation Rental Service',
        'apartment in Saket'
      ]
    },
    { name: 'Book Now', href: '#book' },
    { 
      name: 'Serviced Apartments', 
      href: '#apartments', 
      hasDropdown: true,
      dropdownItems: [
        { name: 'Luxury Private Room in\nSaket Near Max Hospital' },
        { name: 'Luxury Apartment in\nSouth Delhi', hasSubDropdown: true },
        { name: 'Luxury Service\nApartment near Saket', hasSubDropdown: true },
        { name: '3 BHK Service Apartment\nNear Max Saket' },
        { name: 'Fully Furnished Serviced\nApartment' },
        { name: 'Fully Furnished Short stay 4\nBHK' },
      ]
    },
    { name: 'Blogs', href: '#blogs' },
    { name: 'Contact us', href: '#contact' },
  ];

  // Helper to render text with red 'i' dots to match the branding
  const renderBrandedText = (text) => {
    return text.split('').map((char, index) => {
      if (char.toLowerCase() === 'i') {
        return (
          <span key={index} className="relative inline-block">
            <span className="opacity-0">{char}</span>
            <span className="absolute inset-0 text-zinc-900 font-bold">{char === 'i' ? 'ı' : 'I'}</span>
            {char === 'i' && (
              <span className="absolute top-[2px] left-[45%] -translate-x-1/2 w-[3px] h-[3px] bg-red-600 rounded-full"></span>
            )}
          </span>
        );
      }
      return <span key={index}>{char}</span>;
    });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white shadow-sm py-4'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex flex-col items-center group">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center"
          >
            {/* Namaste Folded Hands SVG */}
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500 mb-1">
              <path d="M12 3C12 3 15.5 8 15.5 13C15.5 16 13 21 13 21" />
              <path d="M12 3C12 3 8.5 8 8.5 13C8.5 16 11 21 11 21" />
              <path d="M11 21L8 18M13 21L16 18" />
              <path d="M8 13C6 13 4.5 14.5 4.5 16.5C4.5 18.5 6 20 6 20" />
              <path d="M16 13C18 13 19.5 14.5 19.5 16.5C19.5 18.5 18 20 18 20" />
            </svg>
            <span className="text-sm md:text-base font-serif tracking-[0.2em] text-zinc-900 uppercase leading-none">
              Namastey
            </span>
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] text-zinc-600 uppercase mt-0.5 ml-1">
              Homes
            </span>
          </motion.div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center">
          <ul className="flex items-center gap-5 lg:gap-7">
            {navLinks.map((link, index) => (
              <li 
                key={link.name} 
                className="relative group"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={link.href}
                  className="flex items-center gap-1 text-[13px] font-bold text-zinc-900 transition-colors group-hover:text-red-600 tracking-wide py-4"
                >
                  {renderBrandedText(link.name)}
                  {link.hasDropdown && (
                    <svg className="w-4 h-4 text-zinc-900 group-hover:text-red-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </a>

                {/* Dropdown Menu */}
                {link.hasDropdown && (
                  <AnimatePresence>
                    {activeDropdown === index && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-[80%] left-0 min-w-[320px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-zinc-100 py-6 z-50 pt-2"
                      >
                        {/* Red Top Border Line */}
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-red-600"></div>
                        <ul className="flex flex-col space-y-5">
                          {link.dropdownItems.map((item, i) => {
                            const itemName = typeof item === 'string' ? item : item.name;
                            const hasSub = typeof item === 'object' && item.hasSubDropdown;
                            
                            return (
                              <li key={i} className="px-8 group/item">
                                <a 
                                  href="#" 
                                  className="flex items-center justify-between text-[13px] font-bold text-zinc-900 hover:text-red-600 transition-colors"
                                >
                                  <span className="leading-[1.8] whitespace-pre-wrap">
                                    {renderBrandedText(itemName)}
                                  </span>
                                  {hasSub && (
                                    <svg className="w-4 h-4 text-zinc-900 group-hover/item:text-red-600 transition-colors ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                    </svg>
                                  )}
                                </a>
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
            
            {/* Cart/Bag Icon */}
            <li>
              <button className="pr-2 pl-4 text-zinc-900 hover:text-red-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </button>
            </li>
          </ul>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="xl:hidden p-2 text-zinc-900 rounded-md hover:bg-zinc-200 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden bg-zinc-50 border-t border-zinc-200 shadow-2xl overflow-hidden mt-3 max-h-[70vh] overflow-y-auto"
          >
            <ul className="flex flex-col space-y-1 p-4">
              {navLinks.map((link, index) => (
                <li key={link.name}>
                  <div
                    className="flex justify-between items-center px-4 py-3 bg-white rounded-lg border border-zinc-100 mb-2 shadow-sm"
                    onClick={() => link.hasDropdown && setActiveDropdown(activeDropdown === index ? null : index)}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.hasDropdown) e.preventDefault();
                        else setIsMobileMenuOpen(false);
                      }}
                      className="text-[15px] font-bold text-zinc-800 hover:text-red-600 flex-1"
                    >
                      {renderBrandedText(link.name)}
                    </a>
                    {link.hasDropdown && (
                      <motion.svg 
                        animate={{ rotate: activeDropdown === index ? 180 : 0 }}
                        className="w-5 h-5 text-zinc-400" 
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </motion.svg>
                    )}
                  </div>
                  
                  {/* Mobile Dropdown Items */}
                  {link.hasDropdown && (
                    <AnimatePresence>
                      {activeDropdown === index && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="pl-6 pr-4 pb-2 space-y-1"
                        >
                          {link.dropdownItems.map((item, i) => {
                            const itemName = typeof item === 'string' ? item : item.name;
                            return (
                              <li key={i}>
                                <a 
                                  href="#" 
                                  className="block py-2 text-[14px] font-bold text-zinc-600 hover:text-red-600"
                                >
                                  <span className="whitespace-pre-wrap">{renderBrandedText(itemName)}</span>
                                </a>
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
