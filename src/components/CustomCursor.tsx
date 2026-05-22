import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const rafRef = useRef<number>(0);

  const springConfig = { damping: 28, stiffness: 300, mass: 0.5 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  const slowSpringX = useSpring(cursorX, { damping: 40, stiffness: 150, mass: 0.8 });
  const slowSpringY = useSpring(cursorY, { damping: 40, stiffness: 150, mass: 0.8 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);

    const onHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.dataset.cursor === 'pointer'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousemove', onHoverStart);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousemove', onHoverStart);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      cancelAnimationFrame(rafRef.current);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Glow aura */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full"
        style={{
          x: slowSpringX,
          y: slowSpringY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHovering ? 80 : 48,
          height: isHovering ? 80 : 48,
          background: isHovering
            ? 'radial-gradient(circle, rgba(74,222,128,0.12) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)',
          transition: 'width 0.3s ease, height 0.3s ease, background 0.3s ease',
        }}
      />
      {/* Main dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full mix-blend-difference"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          width: isClicking ? 6 : isHovering ? 10 : 7,
          height: isClicking ? 6 : isHovering ? 10 : 7,
          background: isHovering ? '#4ade80' : '#f5f5f5',
          transition: 'width 0.2s ease, height 0.2s ease, background 0.2s ease',
          boxShadow: isHovering ? '0 0 10px rgba(74,222,128,0.6)' : 'none',
        }}
      />
    </>
  );
}
