'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2, AlertCircle } from 'lucide-react';

interface AnalysisFormProps {
  onAnalyze: (url: string) => void;
  isLoading: boolean;
}

export default function AnalysisForm({ onAnalyze, isLoading }: AnalysisFormProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('INPUT_REQUIRED');
      return;
    }
    setError('');
    onAnalyze(url);
  };

  return (
    <div className="w-full relative group z-20">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        
        {/* The Glass Command Bar */}
        <div className="relative">
          <input
            id="url-input"
            type="url"
            placeholder="Paste product URL..."
            className="w-full h-16 pl-6 pr-32 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-white placeholder:text-white/20 font-mono text-sm focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all shadow-xl aria-invalid:border-risk-high/50"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={isLoading}
            autoComplete="off"
            spellCheck="false"
            aria-invalid={!!error}
            aria-describedby={error ? "error-message" : undefined}
          />

          {/* Floating Action Button inside Input */}
          <div className="absolute right-2 top-2 bottom-2">
            <button
              type="submit"
              disabled={isLoading || !url}
              className="h-full px-6 bg-white text-black rounded-lg font-bold text-xs uppercase tracking-wider hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  Scan <ArrowRight className="h-3 w-3" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Status / Error Message */}
        <div className="h-6 pl-2">
            {error && (
              <motion.div 
                id="error-message"
                role="alert"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-risk-high font-mono text-[10px] uppercase tracking-wider"
              >
                <AlertCircle className="h-3 w-3" />
                {error}
              </motion.div>
            )}
        </div>

      </form>
    </div>
  );
}
