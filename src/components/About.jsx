import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="flex-1 order-2 md:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-sm font-bold tracking-widest text-indigo-600 uppercase mb-3">About Us</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 leading-tight">
                Your Home Away From Home in Delhi.
              </h3>
              <p className="text-lg text-zinc-600 mb-6 leading-relaxed">
                Namastey Homes offers a unique blend of comfort, style, and convenience. We provide premium serviced apartments tailored for corporate travelers, ex-pats, and families looking for short or long-term stays in the city.
              </p>
              <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
                Our properties are fully furnished and equipped with modern amenities to ensure a hassle-free living experience. From spacious studio units to expansive 2BHK apartments, we cater to all your accommodation needs with personalized services.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-zinc-100">
                <div>
                  <h4 className="text-3xl font-bold text-indigo-600 mb-2">50+</h4>
                  <p className="text-zinc-500 font-medium">Premium properties</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-cyan-600 mb-2">24/7</h4>
                  <p className="text-zinc-500 font-medium">Customer support</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Image Grid */}
          <div className="flex-1 order-1 md:order-2 w-full">
            <div className="grid grid-cols-2 gap-4 relative">
              <motion.img 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                src="https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=2070&auto=format&fit=crop" 
                alt="Modern Living Room" 
                className="rounded-3xl object-cover h-[300px] w-full shadow-xl"
              />
              <motion.img 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop" 
                alt="Cozy Bedroom" 
                className="rounded-3xl object-cover h-[300px] w-full mt-12 shadow-xl"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
