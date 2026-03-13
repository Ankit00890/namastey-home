import { motion } from 'framer-motion';
import {
  FaNewspaper,
  FaRegNewspaper,
  FaBullhorn,
  FaGlobeAsia,
  FaLeaf,
  FaPlane,
  FaHome,
  FaCompass,
} from 'react-icons/fa';
import {
  MdOutlineArticle,
  MdTravelExplore,
  MdOutlineFeed,
  MdOutlineSearch,
} from 'react-icons/md';
import { BiNews } from 'react-icons/bi';

const Partners = () => {
  const mediaLogos = [
    { name: 'JioNews',           color: '#e11d48', Icon: FaRegNewspaper,  iconSize: 26 },
    { name: 'Lokmat Times',      color: '#991b1b', Icon: FaNewspaper,     iconSize: 26 },
    { name: 'Business Standard', color: '#b91c1c', Icon: MdOutlineFeed,   iconSize: 28 },
    { name: 'LATESTLY',          color: '#7c3aed', Icon: FaBullhorn,      iconSize: 24 },
    { name: 'FIRST INDIA',       color: '#dc2626', Icon: FaGlobeAsia,     iconSize: 26 },
    { name: 'dailyhunt',         color: '#ea580c', Icon: BiNews,          iconSize: 28 },
    { name: 'Google News',       color: '#2563eb', Icon: MdOutlineArticle,iconSize: 28 },
    { name: 'mint',              color: '#1e293b', Icon: FaRegNewspaper,  iconSize: 24 },
  ];

  const bookingLogos = [
    { name: 'Booking.com',  color: '#003580', Icon: MdOutlineSearch,  iconSize: 32 },
    { name: 'MakeMyTrip',   color: '#e52f2f', Icon: MdTravelExplore,  iconSize: 32 },
    { name: 'Agoda',        color: '#4b5563', Icon: FaCompass,        iconSize: 28 },
    { name: 'Airbnb',       color: '#ff385c', Icon: FaHome,           iconSize: 30 },
    { name: 'Skyscanner',   color: '#0770e3', Icon: FaPlane,          iconSize: 28 },
    { name: 'TripAdvisor',  color: '#34a853', Icon: FaLeaf,           iconSize: 28 },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12">

        {/* Awards & Media Section */}
        <div className="mb-24 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black text-zinc-900 mb-16 tracking-tight"
          >
            Voted Best Modern B&B <br className="hidden md:block" />
            5 Years In a Row
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 items-center justify-items-center">
            {mediaLogos.map((logo, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ scale: 1.06 }}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md transition-all duration-300 group-hover:shadow-lg"
                  style={{
                    backgroundColor: logo.color + '18',
                    border: `1.5px solid ${logo.color}35`,
                  }}
                >
                  <logo.Icon size={logo.iconSize} color={logo.color} />
                </div>
                <span className="font-bold text-sm tracking-tight text-zinc-500 group-hover:text-zinc-800 transition-colors duration-300">
                  {logo.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Separator */}
        <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full mb-20" />

        {/* Available On Section */}
        <div className="text-center">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl font-bold text-zinc-900 mb-12 uppercase tracking-widest"
          >
            We Are Available ON :
          </motion.h3>

          <div className="flex flex-wrap justify-center gap-10 md:gap-16 items-center">
            {bookingLogos.map((logo, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, type: 'spring' }}
                whileHover={{ scale: 1.1, y: -3 }}
                className="flex flex-col items-center gap-2 cursor-pointer group"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md transition-all duration-300 group-hover:shadow-xl"
                  style={{
                    backgroundColor: logo.color + '15',
                    border: `1.5px solid ${logo.color}25`,
                  }}
                >
                  <logo.Icon size={logo.iconSize} color={logo.color} />
                </div>
                <span
                  className="font-bold text-sm tracking-tight transition-colors duration-300"
                  style={{ color: logo.color }}
                >
                  {logo.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Partners;
