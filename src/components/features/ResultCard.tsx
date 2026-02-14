'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { DealAnalysis } from '@/core/domain/types';

interface ResultCardProps {
  result: DealAnalysis;
}

export default function ResultCard({ result }: ResultCardProps) {
  const { confidenceScore, verdict, riskFactors, price, productTitle } = result;

  // Determine status color for the "Dot" only
  const getStatusColor = () => {
    if (verdict === 'safe') return 'bg-risk-low shadow-[0_0_15px_var(--color-risk-low)]';
    if (verdict === 'caution') return 'bg-risk-medium shadow-[0_0_15px_var(--color-risk-medium)]';
    return 'bg-risk-high shadow-[0_0_15px_var(--color-risk-high)]';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", bounce: 0.4 }}
      className="w-full max-w-4xl mx-auto mt-8 glass-panel rounded-2xl overflow-hidden text-white border border-white/10"
    >
      {/* Header: Report ID & Meta */}
      <div className="flex flex-col md:flex-row border-b border-white/10 bg-black/20">
        <div className="p-6 md:border-r border-white/10 flex-1">
          <span className="block text-[10px] font-mono text-white/40 tracking-widest uppercase mb-2">Product Target</span>
          <h3 className="text-lg font-bold leading-tight line-clamp-2 text-white/90">{productTitle}</h3>
        </div>
        <div className="p-6 flex-shrink-0 min-w-[200px] bg-white/5">
          <span className="block text-[10px] font-mono text-white/40 tracking-widest uppercase mb-2">Detected Price</span>
          <p className="text-2xl font-mono tracking-tighter text-white">{price.currency} {price.currentPrice.toLocaleString()}</p>
        </div>
      </div>

      {/* Main Analysis Block */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        
        {/* Left: The Verdict */}
        <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-white/10 relative overflow-hidden">
            {/* Background Glow */}
            <div className={cn("absolute top-0 right-0 w-64 h-64 opacity-10 blur-3xl pointer-events-none rounded-full translate-x-1/2 -translate-y-1/2", getStatusColor().replace('shadow-', '').replace('bg-', 'bg-'))} />
            
          <span className="block text-[10px] font-mono tracking-widest uppercase mb-6 text-white/50">Confidence Score</span>
          <div className="text-7xl md:text-8xl font-bold tracking-tighter leading-none mb-8 text-white">
            {confidenceScore}
            <span className="text-xl font-normal text-white/30 ml-2">/100</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className={cn("h-3 w-3 rounded-full animate-pulse", getStatusColor())} />
            <span className="text-xl font-medium uppercase tracking-widest">
              {verdict}
            </span>
          </div>
        </div>

        {/* Right: The Evidence List */}
        <div className="p-8 md:p-12 bg-black/20">
          <span className="block text-[10px] font-mono tracking-widest uppercase mb-6 text-white/40">
            Detected Signals ({riskFactors.length})
          </span>

          {riskFactors.length === 0 ? (
            <div className="text-white/30 font-mono text-xs border border-dashed border-white/10 p-4 rounded bg-white/5">
              <span>//</span> NO_ANOMALIES_DETECTED<br/>
              <span>//</span> SCAN_COMPLETE_CLEAN
            </div>
          ) : (
            <ul className="space-y-4">
              {riskFactors.map((risk, i) => (
                <li key={risk.id} className="font-mono text-xs border-b border-white/10 pb-3 last:border-0">
                  <div className="flex justify-between mb-1">
                    <span className="font-bold uppercase text-risk-high tracking-wide">
                      {risk.id.replace(/_/g, ' ')}
                    </span>
                    <span className="text-risk-high font-bold bg-risk-high/10 px-1 rounded">-[{risk.scoreDeduction}]</span>
                  </div>
                  <p className="text-white/50 leading-relaxed normal-case">
                    {risk.description}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      
      {/* Footer: Timestamp */}
      <div className="border-t border-white/10 p-2 bg-black/40 text-white/20 text-[10px] font-mono uppercase flex justify-between">
        <span>Scanned by NoFakeDeal Engine v2.0</span>
        <span>{new Date().toISOString()}</span>
      </div>

    </motion.div>
  );
}
