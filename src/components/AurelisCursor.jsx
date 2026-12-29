import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function AurelisCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [hovered, setHovered] = useState(false);
  const location = useLocation();

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 480, damping: 38, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 480, damping: 38, mass: 0.35 });

  useEffect(() => {
    setLabel('');
    setHovered(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const labelTarget = e.target?.closest?.('[data-cursor]');
      if (labelTarget) {
        setLabel(labelTarget.getAttribute('data-cursor') || '');
        setHovered(true);
        return;
      }

      const interactiveTarget = e.target?.closest?.('a, button, [role="button"]');
      setLabel('');
      setHovered(Boolean(interactiveTarget));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const size = label ? 78 : hovered ? 36 : 20;

  return (
    <motion.div
      className={`aurelis-cursor ${label ? 'aurelis-cursor--labeled' : ''}`}
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
      }}
      aria-hidden="true"
    >
      {label ? <span className="aurelis-cursor__label">{label}</span> : null}
    </motion.div>
  );
}
