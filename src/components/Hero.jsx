import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop',
      title: 'Hospitality Stay',
      subtitle: 'Fully serviced & furnished',
      rating: '4.9'
    },
    {
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop',
      title: 'Corporate Stay',
      subtitle: 'Seamless business travel',
      rating: '4.8'
    },
    {
      image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/87569573.jpg?k=1949cf52ac4212487a90ab01d0fa20405de37dc1cad568b14ce7594cbbc3ddd8&o=',
      title: 'Hotel & Banquets',
      subtitle:'Luxury and celebrations',
      rating: '5.0'
    },
    {
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop',
      title: 'Vacation Rental Homes',
      subtitle: 'Your home away from home',
      rating: '4.9'
    },
    {
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2070&auto=format&fit=crop',
      title: 'Farmhouse',
      subtitle: 'Nature and tranquility',
      rating: '4.8'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-white"
    >
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-red-400/10 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-orange-400/10 blur-[120px]" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-12">
        {/* Text Area */}
        <div className="flex-1 text-center md:text-left mt-16 md:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-2 rounded-full bg-zinc-50 border border-zinc-200 mb-6"
          >
            <span className="text-sm font-medium text-red-600">Premium Serviced Apartments in Delhi</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-zinc-900 tracking-tight leading-tight mb-6"
          >
            Experience <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">
              Luxury Living
            </span>
            <br /> made simple.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-600 mb-10 max-w-2xl mx-auto md:mx-0"
          >
            Discover our exclusive collection of fully furnished serviced apartments designed for your comfort and convenience during your stay in the city.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
          >
            <a 
              href="#apartments" 
              className="px-8 py-4 w-full sm:w-auto text-center rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 hover:shadow-red-600/30 hover:-translate-y-1"
            >
              Explore Apartments
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 w-full sm:w-auto text-center rounded-xl bg-white text-zinc-900 font-semibold hover:bg-zinc-50 border border-zinc-200 transition-all hover:-translate-y-1 shadow-sm"
            >
              Contact Us
            </a>
          </motion.div>
        </div>

        {/* Image Area */}
        <div className="flex-1 w-full h-[500px] md:h-[600px] relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border border-zinc-100"
          >
            <AnimatePresence mode="wait">
              <motion.img 
                key={currentImage}
                src={heroSlides[currentImage].image} 
                alt="Luxury Apartment Interior" 
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            
            {/* Image Indicators */}
            <div className="absolute top-6 right-6 flex gap-2 z-10">
              {heroSlides.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentImage ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'}`}
                />
              ))}
            </div>

            {/* Soft gradient overlay instead of heavy dark one */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/50 via-transparent to-transparent" />
            
            {/* Floating Card */}
             <motion.div
              key={`card-${currentImage}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-white/40 shadow-xl"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-zinc-900 font-bold">{heroSlides[currentImage].title}</p>
                  <p className="text-zinc-600 text-sm font-medium">{heroSlides[currentImage].subtitle}</p>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  <span className="font-bold text-zinc-900">{heroSlides[currentImage].rating}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
