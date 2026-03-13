import { motion } from 'framer-motion';

const Vacancy = () => {
  return (
    <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-white mt-12">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?q=80&w=2000&auto=format&fit=crop" 
          alt="Coffee setting on balcony" 
          className="w-full h-full object-cover"
        />
        {/* Bright gradient overlay matching the light theme */}
        <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 text-zinc-900">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm md:text-base font-bold tracking-[0.2em] uppercase mb-4 text-zinc-600 drop-shadow-sm"
          >
            V I S I T &nbsp; D E L H I , N C R &nbsp; I N &nbsp; S T Y L E
          </motion.h4>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black mb-6 drop-shadow-sm"
          >
            We Have Vacancy!
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-700 font-medium leading-relaxed max-w-2xl drop-shadow-sm"
          >
            3 Marketing Intern, 4 Sales and Marketing , 5 House Keeping Staff , 1 Front office sales and support executive
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="md:pr-12"
        >
          <a 
            href="#apply" 
            className="inline-block px-10 py-4 bg-zinc-900 text-white font-bold text-lg rounded-sm hover:bg-red-600 transition-colors shadow-xl hover:scale-105 active:scale-95 duration-200"
          >
            Apply Now
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Vacancy;
