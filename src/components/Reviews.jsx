import { motion } from 'framer-motion';

const Reviews = () => {
  const reviews = [
    {
      name: 'Sonia Gupta',
      role: 'Doctor',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
      text: 'Staying at Namastey Homes was a transformative experience. The service apartments felt like a true home away from home, offering all the comforts and amenities needed for a relaxing stay. The location in Saket is perfect for exploring the vibrant culture of Delhi while providing a peaceful retreat after a day of adventure. I particularly enjoyed the easy access to local attractions and the warm hospitality of the staff. Highly recommend for anyone looking to immerse themselves in the heart of Delhi.'
    },
    {
      name: 'Brandy Zimmer',
      role: 'Travel Blogger',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
      text: 'Staying at Namastey Homes was an absolute delight. The ambiance felt like a cozy sanctuary amidst the bustling city. I loved the spacious layout of the apartment, which provided a perfect blend of comfort and style. The proximity to local attractions made it easy to explore the rich culture of Delhi, while the serene environment offered a peaceful escape after a day of adventure. The staff were incredibly welcoming and attentive, ensuring that my stay was nothing short of exceptional. I can\'t wait to return and experience the warmth of Namastey Homes again.'
    },
    {
      name: 'Emily Chen',
      role: 'Digital Nomad',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
      text: 'My experience at Namastey Homes was nothing short of magical. The apartments are a perfect blend of elegance and comfort, making it feel like a true sanctuary in the heart of Delhi. I was captivated by the rich cultural tapestry surrounding the area, and coming back to such a beautifully appointed space each night was simply wonderful. The attention to detail from the staff made me feel valued as a guest.'
    },
    {
      name: 'Rajiv Sharma',
      role: 'Business Executive',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      text: 'Staying at Namastey Homes was an absolute delight. The ambiance felt like a cozy sanctuary amidst the bustling city. I loved the spacious layout of the apartment, which provided a perfect blend of comfort and style. The proximity to local attractions made it easy to explore the rich culture of Delhi, while the serene environment offered a peaceful escape. Highly recommended for business trips.'
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="mb-16">
          <motion.h4 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-[0.3em] text-zinc-500 uppercase mb-4"
          >
            R E V I E W S
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight"
          >
            Guest Reviews
          </motion.h2>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
              className="group cursor-default bg-white p-8 md:p-10 rounded-[2rem] shadow-sm hover:shadow-[0_20px_40px_rgba(220,38,38,0.08)] border border-zinc-100 transition-all duration-300"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <svg className="w-8 h-8 text-red-500 opacity-20 mb-6 group-hover:opacity-40 group-hover:scale-110 transition-all" fill="currentColor" viewBox="0 0 32 32">
                    <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2h2V8h-2zm16 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2h2V8h-2z" />
                  </svg>
                  
                  <p className="text-[15px] md:text-base text-zinc-600 leading-relaxed italic mb-8">
                    "{review.text}"
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-zinc-100 group-hover:border-red-500 transition-colors">
                    <img 
                      src={review.image} 
                      alt={review.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900">{review.name}</h4>
                    <p className="text-sm font-medium text-zinc-500">{review.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Reviews;
