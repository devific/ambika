import React from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '../ui/SectionWrapper';
import { Button } from '../ui/Button';
import { IMAGES, VIDEOS } from '../../constants';

export const FeaturedCollections: React.FC = () => {
  return (
    <SectionWrapper className="bg-sand-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-200 to-transparent opacity-50" />
      
      <div className="space-y-24 lg:space-y-32">
        {/* Section Header to unify the content */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-gold-500 uppercase tracking-[0.2em] text-sm font-medium block mb-4"
          >
            Since 1998
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-plum-950 mb-6"
          >
            Curated Collections
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="h-1 bg-gold-400 mx-auto"
          />
        </div>

        {/* Special Occasion (Row 1) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div 
            className="relative group overflow-hidden rounded-2xl"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute inset-0 bg-plum-900/10 group-hover:bg-transparent transition-colors z-10" />
            <img 
              src={IMAGES.NECKLACE_SPECIAL} 
              alt="Special Occasion Necklace" 
              className="w-full h-[500px] lg:h-[700px] object-cover rounded-2xl shadow-xl"
            />
          </motion.div>
          
          <div className="flex flex-col space-y-8 lg:pl-12">
            <h3 className="text-3xl lg:text-5xl font-serif text-plum-950 leading-tight">
              Best Collection For <br />
              <span className="text-plum-700 italic">Special Occasion</span>
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed font-light">
              With our exquisite jewelry collection, you can be sure to give your occasions an unforgettable touch with special occasion Ambika Jewellers.
            </p>
            <div>
              <Button variant="outline">See More</Button>
            </div>
          </div>
        </div>

        {/* Luxury Products (Row 2 - Reversed) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="flex flex-col space-y-8 order-2 lg:order-1 lg:pr-12">
            <h3 className="text-3xl lg:text-5xl font-serif text-plum-950 leading-tight">
              Luxury <span className="text-plum-700 italic">Products</span>
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed font-light">
              The necklace and pendant in this collection are handcrafted with precision and care. Every piece is crafted with a touch of royal elegance, durability, and quality to elevate your look effortlessly.
            </p>
            <div>
              <Button variant="outline">See More</Button>
            </div>
          </div>

          <motion.div 
            className="relative group overflow-hidden rounded-2xl order-1 lg:order-2"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.5 }}
          >
            <img 
              src={IMAGES.LUXURY_PENDANT} 
              alt="Luxury Pendant" 
              className="w-full h-[500px] lg:h-[700px] object-cover rounded-2xl shadow-xl"
            />
          </motion.div>
        </div>

        {/* Women's Fashion (Row 3 - Centered) */}
        <div>
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h3 className="text-3xl lg:text-6xl font-serif text-plum-950 mb-6">
              Women's <span className="italic text-plum-700">Fashion</span>
            </h3>
            <p className="text-gray-600 text-lg mb-8 font-light leading-relaxed">
              Discover the latest trends in traditional jewelry with our exquisite selection of women's fashion jewelry. Ambika Jewellers is known for elegant, classy, and timeless designs that reflect your inner beauty.
            </p>
            <Button variant="outline">See More</Button>
          </div>
          
          <motion.div 
            className="w-full h-[400px] lg:h-[600px] overflow-hidden rounded-2xl relative shadow-2xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img 
              src={IMAGES.WOMEN_FASHION_BANNER} 
              alt="Women's Fashion Banner" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-plum-950/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-center md:text-left">
              <span className="text-white/80 uppercase tracking-widest text-sm">New Season</span>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export const VijayMahotsav: React.FC = () => {
  const videos = [VIDEOS.REEL_4, VIDEOS.REEL_3, VIDEOS.REEL_2, VIDEOS.REEL_1];

  return (
    <SectionWrapper className="bg-sand-50 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl lg:text-5xl font-serif text-plum-950">Vijay Mahotsav</h2>
        <div className="w-24 h-1 bg-gold-500 mx-auto mt-6" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {videos.map((src, index) => (
          <motion.div
            key={index}
            className="aspect-[9/16] rounded-xl overflow-hidden shadow-lg cursor-pointer relative group bg-black"
            whileHover={{ y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <video
              src={src}
              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50 pointer-events-none" />
            
            {/* Play icon overlay hint */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
               <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/50">
                 <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};