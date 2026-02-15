import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'gold';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-8 py-4 rounded-none uppercase tracking-widest text-sm font-medium transition-all duration-300 relative overflow-hidden group";
  
  const variants = {
    primary: "bg-plum-900 text-white hover:bg-plum-800 border border-plum-900",
    outline: "bg-transparent border border-plum-900 text-plum-900 hover:bg-plum-900 hover:text-white",
    ghost: "bg-transparent text-plum-900 hover:text-plum-700",
    gold: "bg-gradient-to-r from-gold-500 to-gold-400 text-plum-950 hover:from-gold-400 hover:to-gold-300 font-bold",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};