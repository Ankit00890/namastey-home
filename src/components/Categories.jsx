import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Categories = () => {
  const stayTypes = [
    { name: 'Hotels & Banquets', image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=400&auto=format&fit=crop' },
    { name: 'Home Stays', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=400&auto=format&fit=crop' },
    { name: 'Serviced Apartments', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=400&auto=format&fit=crop' },
    { name: 'Resorts', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=400&auto=format&fit=crop' },
    { name: 'Farmhouse', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=400&auto=format&fit=crop' },
    { name: 'Villas', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwzQooh2x-BRoSVEdDuq3G0mHfgRb-px76tQ&s' },
  ];

  const largeCards = [
    { name: 'Medical Stay', image: 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?q=80&w=600&auto=format&fit=crop' },
    { name: 'Vacation Rental Homes', image: 'https://plus.unsplash.com/premium_photo-1687710306880-95c72d9a19c5?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: 'Leisure Stay', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=600&auto=format&fit=crop' },
  ];

  const sliderImages = [
    'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1700884597572-45ea007196a8?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1521783593447-5702b9bfd267?q=80&w=604&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop'
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === 3 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <section id="categories" className="py-24 bg-zinc-50 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-100/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-100/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Icons Row */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 mb-20"
        >
          {stayTypes.map((type, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 mb-4 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] group-hover:shadow-[0_20px_40px_rgba(220,38,38,0.15)] transition-all duration-300 border border-white relative">
                <img 
                  src={type.image} 
                  alt={type.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <p className="text-zinc-800 font-bold text-center text-[15px] group-hover:text-red-600 transition-colors">
                {type.name}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Large Featured Cards Row */}
        {/* Hero-style Corporate Stay Section */}
        <div className="mb-24 mt-12 bg-white rounded-[2.5rem] p-4 md:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-zinc-100 flex flex-col lg:flex-row gap-8 lg:gap-12 overflow-hidden">
          {/* Left Text */}
          <div className="flex-1 flex flex-col justify-center px-4 md:px-8 py-8 lg:py-0">
            <motion.h4 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-bold tracking-[0.3em] text-red-500 uppercase mb-4"
            >
              Featured Service
            </motion.h4>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl font-black text-zinc-900 mb-6 leading-tight"
            >
              Corporate Stay
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-zinc-600 text-lg leading-relaxed mb-8"
            >
              Experience seamless business travel with our fully serviced and furnished apartments. Designed for professionals seeking comfort, convenience, and premium amenities.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <button className="bg-zinc-900 hover:bg-red-600 text-white px-8 py-4 rounded-full font-bold transition-colors w-max shadow-md hover:shadow-xl hover:-translate-y-1 transform duration-300">
                Book Corporate Stays
              </button>
            </motion.div>
          </div>

          {/* Right Image Slider */}
          <div className="flex-1 relative h-[400px] lg:h-[500px] rounded-[2rem] overflow-hidden group">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide}
                src={sliderImages[currentSlide]}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 w-full h-full object-cover"
                alt="Corporate Stay"
              />
            </AnimatePresence>

            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

            {/* Premium Amenities Overlay Card */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white flex justify-between items-center transform transition-all duration-300 hover:scale-[1.02]">
              <div>
                <h4 className="font-bold text-zinc-900 text-lg mb-1">Premium Amenities</h4>
                <p className="text-zinc-500 font-medium text-sm">Fully serviced & furnished</p>
              </div>
              <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1.5 rounded-lg border border-yellow-200">
                <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-bold text-zinc-900 text-base">4.9</span>
              </div>
            </div>

            {/* Navigation Indicators */}
            <div className="absolute top-6 right-6 flex gap-2 z-10">
              {sliderImages.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Regular Remaining Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {largeCards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group cursor-pointer rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-[0_20px_40px_rgba(220,38,38,0.12)] transition-all duration-300 border border-zinc-100"
            >
              <div className="relative h-[250px] overflow-hidden">
                <img 
                  src={card.image} 
                  alt={card.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
              </div>
              <div className="p-6 text-center border-t-2 border-transparent group-hover:border-red-500 transition-colors duration-300 bg-white relative">
                <h3 className="text-lg font-bold text-zinc-900 group-hover:text-red-600 transition-colors">
                  {card.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Categories
