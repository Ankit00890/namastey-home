import { motion } from 'framer-motion';

const apartments = [
  {
    id: 1,
    title: 'Studio Apartment',
    description: 'Perfect for solo travelers or couples, our studio apartments offer a cozy and efficient open-plan living space.',
    features: ['Queen Bed', 'Kitchenette', 'Ensuite Bathroom', 'Work Desk'],
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 2,
    title: '1 BHK Apartment',
    description: 'Ideal for extended stays, featuring a separate bedroom, spacious living area, and a fully equipped modular kitchen.',
    features: ['King Bed', 'Full Kitchen', 'Living Area', 'Balcony'],
    image: 'https://images.unsplash.com/photo-1502672260266-1c1f513a89be?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 3,
    title: '2 BHK Apartment',
    description: 'Our most spacious offering for families or small groups, providing privacy, comfort, and premium home amenities.',
    features: ['2 Bedrooms', '2 Bathrooms', 'Large Living Room', 'Dining Area'],
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Corporate Suite',
    description: 'Tailored for business professionals demanding high-speed connectivity and a quiet environment for maximum productivity.',
    features: ['Premium Workspace', 'High-Speed WiFi', 'Daily Cleaning', 'Concierge'],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const Apartments = () => {
  return (
    <section id="apartments" className="py-24 bg-zinc-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-zinc-900 mb-4"
          >
            Our Serviced Apartments
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-zinc-600"
          >
            Choose from our curated selection of properties designed to meet your specific needs and lifestyle.
          </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {apartments.map((apt) => (
            <motion.div 
              key={apt.id}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl border border-zinc-100 group transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={apt.image} 
                  alt={apt.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-zinc-900 mb-3">{apt.title}</h3>
                <p className="text-zinc-600 mb-6 line-clamp-2">{apt.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {apt.features.map((feature, index) => (
                    <span 
                      key={index} 
                      className="text-xs font-semibold px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                <a href="#contact" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-800 transition-colors">
                  Check Availability
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Apartments;
