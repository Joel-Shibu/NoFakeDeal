'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsComplete(true), 500);
          return 100;
        }
        // Random increment for "hacking" feel
        return prev + Math.floor(Math.random() * 10) + 1;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] bg-black flex flex-col justify-between p-10 font-mono text-white"
        >
          {/* Top Bar */}
          <div className="flex justify-between items-start opacity-50 text-xs">
            <span>INITIALIZING_CORE_SYSTEMS</span>
            <span>V2.0.4</span>
          </div>

          {/* Center Percent */}
          <div className="flex justify-center items-center">
            <div className="text-9xl font-bold tracking-tighter tabular-nums">
              {Math.min(100, progress)}%
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex justify-between items-end opacity-50 text-xs">
            <div className="flex flex-col gap-1">
              <span>LOADING_MODULES...</span>
              <span>[OK] THREE.JS ENGINE</span>
              <span>[OK] SCORING_ALGORITHM</span>
              <span>[OK] NEURAL_NET</span>
            </div>
            <span>NO/FAKE/DEAL</span>
          </div>
          
          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 h-1 bg-white transition-all duration-300 ease-out" style={{ width: `${progress}%` }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
