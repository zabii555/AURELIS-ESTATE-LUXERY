import React from 'react';
import { motion } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function RevealBlock({ children, delay = 0, y = 26, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function MaskedLineReveal({ children, delay = 0, className = '' }) {
  return (
    <span style={{ display: 'block', overflow: 'hidden' }} className={className}>
      <motion.span
        style={{ display: 'block' }}
        initial={{ y: '108%', opacity: 0.25 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 1.05, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function PhotoReveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, clipPath: 'inset(6% 0% 6% 0%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 1.05, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
