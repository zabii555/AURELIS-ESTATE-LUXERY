import React from 'react';
import { motion } from 'framer-motion';
import { BrandMonogram } from './BrandMonogram';
import { EDITORIAL_EASE } from './RevealMotion';

export function PageTransition({ children }) {
  return (
    <>
      <motion.div
        className="page-curtain"
        initial={{ scaleY: 1, originY: 0 }}
        animate={{ scaleY: 0, originY: 0 }}
        exit={{ scaleY: 1, originY: 1 }}
        transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
      >
        <motion.div
          initial={{ opacity: 0.9 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <BrandMonogram compact />
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </>
  );
}
