import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { IMAGES, PRODUCT_IMAGES } from "../../constants";
const TABS = ["NEW ARRIVAL", "BEST SELLER", "SPECIAL OFFER"];

export const TabsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <SectionWrapper>
      <div className="flex flex-col items-center mb-16">
        <div className="flex flex-wrap justify-center gap-8 border-gray-200 pb-4">
          {TABS.map((tab, index) => (
            <button
              key={tab}
              onClick={() => setActiveTab(index)}
              className={`text-lg font-serif tracking-widest transition-colors duration-300 relative pb-4 px-4 ${
                activeTab === index
                  ? "text-plum-900"
                  : "text-gray-400 hover:text-plum-700"
              }`}
            >
              {tab}
              {activeTab === index && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-plum-900"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[600px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
          >
            {PRODUCT_IMAGES?.slice(0, 12)?.map((img, idx) => (
              <div key={`${activeTab}-${idx}`} className="group cursor-pointer">
                <div className="overflow-hidden rounded-xl border border-gray-100 relative shadow-sm hover:shadow-xl transition-all duration-300 group-hover:border-gold-300">
                  <div className="aspect-[4/5] bg-gray-50 overflow-hidden">
                    <img
                      src={img}
                      alt="Jewelry Item"
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold-400/50 rounded-xl transition-all duration-300 pointer-events-none" />
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
};
