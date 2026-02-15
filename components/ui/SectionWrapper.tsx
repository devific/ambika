import React from "react";
import { motion } from "framer-motion";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  noPadding?: boolean;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  className = "",
  id = "",
  noPadding = false,
}) => {
  return (
    <section
      id={id}
      className={`relative w-full overflow-hidden ${noPadding ? "" : "py-16 lg:py-28"} ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="container mx-auto px-6 md:px-12"
      >
        {children}
      </motion.div>
    </section>
  );
};
