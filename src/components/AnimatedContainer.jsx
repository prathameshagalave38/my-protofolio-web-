import { motion } from 'motion/react';

export default function AnimatedContainer({ 
  children, 
  delay = 0, 
  direction = 'up', // 'up', 'down', 'left', 'right', 'none'
  className = "" 
}) {
  const getDirections = () => {
    switch (direction) {
      case 'up': return { y: 20 };
      case 'down': return { y: -20 };
      case 'left': return { x: 20 };
      case 'right': return { x: -20 };
      case 'none':
      default: return { x: 0, y: 0 };
    }
  };

  const initialOffset = getDirections();

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ 
        duration: 0.6, 
        delay: delay,
        ease: [0.16, 1, 0.3, 1] // Custom premium ease-out curve
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
