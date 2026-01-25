
import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const Cursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const cursorX = useSpring(0, { damping: 20, stiffness: 200 });
  const cursorY = useSpring(0, { damping: 20, stiffness: 200 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 10);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-5 h-5 bg-white rounded-full z-[100] pointer-events-none mix-blend-difference hidden md:block"
        style={{ x: cursorX, y: cursorY }}
      />
      <motion.div
        className="fixed top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full z-[99] pointer-events-none blur-[100px] hidden md:block"
        style={{ 
          x: useSpring(cursorX, { damping: 30, stiffness: 100 }), 
          y: useSpring(cursorY, { damping: 30, stiffness: 100 }),
          translateX: '-40%',
          translateY: '-40%'
        }}
      />
    </>
  );
};

export default Cursor;
