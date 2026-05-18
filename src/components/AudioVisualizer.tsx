import React from 'react';
import { motion } from 'framer-motion';
export function AudioVisualizer({
  className = '',
  active = true



}: {className?: string;active?: boolean;}) {
  const bars = 5;
  return (
    <div className={`flex items-end gap-1 h-6 ${className}`}>
      {[...Array(bars)].map((_, i) =>
      <motion.div
        key={i}
        className="w-1.5 bg-fw-red rounded-t-sm"
        animate={
        active ?
        {
          height: ['20%', '100%', '40%', '80%', '30%']
        } :
        {
          height: '20%'
        }
        }
        transition={
        active ?
        {
          duration: 1.5,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
          delay: i * 0.1
        } :
        {
          duration: 0.3
        }
        }
        style={{
          height: '20%'
        }} />

      )}
    </div>);

}