import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { IMAGES } from "../../constants";

export const CTABanner: React.FC = () => {
  return (
    <section className="relative w-full py-24 bg-luxury-gradient overflow-hidden flex items-center">
      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between relative z-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 text-left mb-12 lg:mb-0"
        >
          <span className="text-gold-400 uppercase tracking-widest text-sm font-medium mb-4 block">
            New Design
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight mb-8">
            Find Your <span className="text-gold-300 italic">Sparkle</span>.{" "}
            <br />
            Find Your <span className="text-gold-300 italic">Style</span>.
          </h2>
          <p className="text-white/80 text-lg font-light mb-10 max-w-lg">
            Our new collection is evidence of our belief that creativity and
            innovation are the foundation of timeless beauty.
          </p>
          <Button variant="gold">Contact Now</Button>
        </motion.div>

        {/* Floating Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 relative flex justify-center lg:justify-end"
        >
          {/* Glow Effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-auto bg-gold-500/20 blur-[100px] rounded-full" />

          <motion.img
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            src={IMAGES.CTA_BANGLES}
            alt="Floating Bangles"
            className="w-full max-w-md object-contain drop-shadow-2xl relative z-10"
            style={{ filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.5))" }}
          />
        </motion.div>
      </div>
    </section>
  );
};
