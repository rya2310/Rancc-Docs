import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

export const SecuritySection: React.FC = () => {
  const [randomHex, setRandomHex] = useState<string>('');
  const [sandboxBlocked, setSandboxBlocked] = useState<boolean>(false);

  // Generate random data bytes for the encrypted stream
  useEffect(() => {
    const chars = 'ABCDEF0123456789X&*%@!$#?';
    const interval = setInterval(() => {
      let str = '';
      for (let i = 0; i < 90; i++) {
        str += chars[Math.floor(Math.random() * chars.length)];
      }
      setRandomHex(str);
    }, 120);

    return () => clearInterval(interval);
  }, []);

  // Toggle sandbox warning periodically to represent interception
  useEffect(() => {
    const interval = setInterval(() => {
      setSandboxBlocked(prev => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
      {/* Box 1: Encrypted Data Streams & Supabase Vault */}
      <div className="glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[300px]">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-5 bg-gradient-to-tr from-primary-emerald/10 to-transparent" />
        
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-primary-emerald" />
            <h4 className="text-lg font-bold text-white tracking-tight">Encrypted API Key Cache</h4>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm mb-6 font-sans">
            API keys are loaded dynamically in-memory and wiped immediately upon command completion. RanCC never logs key details.
          </p>
        </div>

        {/* Visual: Encrypted Scrolling Bytes */}
        <div className="relative bg-black/60 rounded-2xl border border-white/5 p-4 font-mono text-[10px] overflow-hidden leading-relaxed h-[150px] flex flex-col justify-between">
          <div className="text-slate-500 truncate select-none">
            {randomHex.slice(0, 45)}<br />
            {randomHex.slice(45, 90)}<br />
            {randomHex.slice(15, 60)}
          </div>

          {/* Secure Lock Overlay */}
          <div className="flex justify-between items-center bg-[#07130c] border border-primary-emerald/30 p-2.5 rounded-xl mt-3">
            <div className="flex flex-col gap-0.5">
              <span className="text-[8px] text-primary-mint uppercase font-bold tracking-widest">KEYS SECURED</span>
              <span className="text-[11px] text-slate-300 font-bold font-mono">LOCAL_KEYS_CONN: ACTIVE</span>
            </div>
            <Lock className="w-4 h-4 text-primary-emerald animate-pulse" />
          </div>
        </div>
      </div>

      {/* Box 2: Secure AI Execution Sandbox */}
      <div className="glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[300px]">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-5 bg-gradient-to-tr from-primary-lime/10 to-transparent" />

        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-primary-lime" />
            <h4 className="text-lg font-bold text-white tracking-tight">Safe Code transformation Gate</h4>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm mb-6 font-sans">
            RanCC code updates are verified against compilation tests. Visual git diff checks prompt for approval before modifications apply.
          </p>
        </div>

        {/* Visual Sandbox Intercept */}
        <div className="relative bg-black/60 rounded-2xl border border-white/5 p-4 font-mono text-[11px] overflow-hidden leading-relaxed h-[150px] flex flex-col justify-between">
          <div>
            <div className="text-slate-500 flex justify-between select-none">
              <span>$ rancc transform --dry-run</span>
              <span>ID: dry_r21s</span>
            </div>
            <div className="text-slate-400 mt-1">
              &gt; Evaluating file rewrites...<br />
              &gt; Compiling Babel JSX parser checks...
            </div>
          </div>

          {/* Dynamic Intercept Bar */}
          <div className="mt-3">
            {sandboxBlocked ? (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-yellow-950/20 border border-yellow-500/30 p-2 rounded-xl text-center flex items-center justify-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-ping" />
                <span className="text-[10px] text-yellow-400 font-bold uppercase tracking-wide">
                  DRY RUN MODE: CODE WRITING DEFERRED (PREVIEW ONLY)
                </span>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-950/20 border border-emerald-500/30 p-2 rounded-xl text-center flex items-center justify-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary-emerald" />
                <span className="text-[10px] text-primary-emerald font-bold uppercase tracking-wide">
                  COMPILATION CHECKS: PASSED (OK)
                </span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
