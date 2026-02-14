'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AnalysisForm from '@/components/features/AnalysisForm';
import ResultCard from '@/components/features/ResultCard';
import Experience from '@/components/scene/Experience';
import type { DealAnalysis } from '@/core/domain/types';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DealAnalysis | null>(null);

  const handleAnalyze = async (url: string) => {
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!data.success) {
        alert(data.error || 'Something went wrong');
        return;
      }

      setResult(data.data);
    } catch (error) {
      console.error('Analysis failed', error);
      alert('Failed to connect to the intelligence engine.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen text-white overflow-hidden selection:bg-white selection:text-black">
      
      {/* 0. The 3D Layer (Background) */}
      <Experience isLoading={isLoading} verdict={result?.verdict} />

      {/* 1. Global Navigation (Floating Glass) */}
      <nav className="fixed top-0 left-0 right-0 h-20 z-50 flex items-center justify-between px-6 md:px-12 pointer-events-none">
        <div className="font-bold tracking-tighter text-xl pointer-events-auto mix-blend-difference">NO/FAKE/DEAL</div>
        <div className="text-[10px] font-mono opacity-50 hidden md:block tracking-widest pointer-events-auto mix-blend-difference">
            V2.0 // SYSTEM_ONLINE
        </div>
      </nav>

      <div className="relative z-10 container mx-auto px-6 md:px-12 pt-32 pb-20 flex flex-col items-center">
        
        {/* 2. The Statement (Hero) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mb-16 text-center"
        >
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-none mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
            DEAL INTELLIGENCE
          </h1>
          <p className="max-w-xl mx-auto text-sm md:text-base font-mono tracking-wide text-gray-400 uppercase">
            Real-time Detection of Manipulative Commerce Patterns
          </p>
        </motion.div>

        {/* 3. The Interaction (Input) */}
        <div className="w-full max-w-3xl mb-12">
          <AnalysisForm onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>

        {/* 4. The Report (Result) */}
        <div className="w-full min-h-[100px] flex justify-center">
          {result && <ResultCard result={result} />}
        </div>

      </div>

      {/* 5. The Footer (Minimal) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-6 left-6 right-6 flex justify-between text-[10px] font-mono text-gray-600 uppercase pointer-events-none mix-blend-difference z-40"
      >
        <span>Zero_Retention_Policy</span>
        <span>Secure_Connection</span>
      </motion.div>

    </main>
  );
}
