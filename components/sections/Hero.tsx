import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '../ui/Button';
import { IMAGES } from '../../constants';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-plum-950">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-plum-950 via-plum-950/50 to-transparent z-10" />
        <div className="absolute inset-0 bg-black/30 z-10" />
        <img 
          src={IMAGES.HERO} 
          alt="Luxury Gold Necklace" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 h-full container mx-auto px-6 md:px-12 flex flex-col justify-center items-center text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-gold-300 tracking-[0.3em] uppercase text-sm mb-6"
        >
          Since 1998
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-8"
        >
          Find Your <span className="italic text-gold-gradient font-light">Sparkle</span>. <br />
          Find Your <span className="italic text-gold-gradient font-light">Style</span>.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="max-w-2xl text-gray-300 font-light text-lg md:text-xl leading-relaxed mb-10"
        >
          Our new collection is evidence of our belief that creativity and innovation are the foundation of timeless beauty.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <Button variant="gold" className="min-w-[200px]">
            Contact Now
          </Button>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-400 to-transparent" />
      </motion.div>
    </div>
  );
};