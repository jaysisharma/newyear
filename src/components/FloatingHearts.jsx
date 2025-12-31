import React from 'react';
import { motion } from 'framer-motion';

const FloatingHearts = () => {
  const hearts = Array.from({ length: 20 });

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 0,
      overflow: 'hidden'
    }}>
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            y: '100vh', 
            x: Math.random() * window.innerWidth 
          }}
          animate={{ 
            opacity: [0, 0.8, 0], 
            y: '-10vh',
            x: (Math.random() - 0.5) * 200 // slight horizontal drift
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 20,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            fontSize: Math.random() * 30 + 10 + 'px',
            color: Math.random() > 0.5 ? '#FF6B8B' : '#FF8E53',
          }}
        >
          ❤
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
