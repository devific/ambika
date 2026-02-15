import React from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '../ui/SectionWrapper';
import { IMAGES } from '../../constants';

interface CardProps {
  title: string;
  image: string;
}

const GanpatiCard: React.FC<CardProps> = ({ title, image }) => (
  <motion.div 
    className="relative bg-plum-900 rounded-2xl overflow-hidden border border-gold-500/30 group"
    whileHover={{ y: -15, borderColor: '#C8A44D' }}
    transition={{ duration: 0.4 }}
  >
    <div className="aspect-square w-full overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
      />
    </div>
    <div className="p-8 text-center absolute bottom-0 left-0 right-0 bg-gradient-to-t from-plum-950 to-transparent pt-20">
      <h3 className="text-2xl font-serif text-white group-hover:text-gold-400 transition-colors">{title}</h3>
    </div>
  </motion.div>
);

export const GanpatiOrnaments: React.FC = () => {
  return (
    <SectionWrapper className="bg-plum-950" id="product">
      <div className="text-center mb-16">
        <h2 className="text-4xl lg:text-5xl font-serif text-white tracking-wide">
          GANPATI <span className="text-gold-500">ORNAMENTS</span>
        </h2>
        <div className="w-24 h-1 bg-gold-500 mx-auto mt-6" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <GanpatiCard title="Ganpati Idol" image={IMAGES.GANPATI_IDOL} />
        <GanpatiCard title="Mouse Idol" image={IMAGES.MOUSE_IDOL} />
        <GanpatiCard title="Temple Ornament" image={IMAGES.TEMPLE_ORNAMENT} />
      </div>
    </SectionWrapper>
  );
};