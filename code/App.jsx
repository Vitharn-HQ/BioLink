import React, { useState } from 'react';
import { Microscope, Dna, Database, Search, Shield, Info, Activity, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [sequence, setSequence] = useState("ATCGGCTAGCTAGCTAGCTAGCTA");

  return (
    <div className="min-h-screen bg-[#0a0f12] text-slate-400 p-8 font-mono overflow-hidden">
      <header className="flex justify-between items-center mb-16 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-cyan-600 rounded-lg shadow-lg shadow-cyan-600/20">
            <Dna className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-black text-white tracking-tighter">BIO<span className="text-cyan-500">LINK</span></h1>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            <Microscope size={14} className="text-cyan-400" /> Genomic Lab v4.2
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        <div className="lg:col-span-3 glass-card bg-white/1 border-white/5 p-12 min-h-[500px] relative overflow-hidden flex flex-col justify-center gap-12">
          {/* Simulated DNA Helix Visualization */}
          <div className="flex justify-center gap-4">
            {sequence.split('').map((base, i) => (
              <motion.div 
                key={i}
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                  base === 'A' ? 'bg-red-500/20 text-red-400' :
                  base === 'T' ? 'bg-blue-500/20 text-blue-400' :
                  base === 'C' ? 'bg-green-500/20 text-green-400' :
                  'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {base}
                </div>
                <div className="w-0.5 h-12 bg-white/5"></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs opacity-50 ${
                  base === 'A' ? 'bg-blue-500/20 text-blue-400' :
                  base === 'T' ? 'bg-red-500/20 text-red-400' :
                  base === 'C' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-green-500/20 text-green-400'
                }`}>
                  {base === 'A' ? 'T' : base === 'T' ? 'A' : base === 'C' ? 'G' : 'C'}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="w-full h-px bg-white/5"></div>

          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Live Sequence Data</span>
            <div className="p-6 bg-black/40 rounded-2xl border border-white/5 font-mono text-cyan-400/70 break-all text-xs leading-relaxed">
              {sequence.repeat(5)}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="glass-card p-6 bg-cyan-500/5 border-cyan-500/10">
            <h3 className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Database size={16} /> Genomic Library
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs">Base Pairs</span>
                <span className="text-xs font-bold text-white">2.4 Billion</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs">Match Confidence</span>
                <span className="text-xs font-bold text-white">99.98%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs">Mutation Risk</span>
                <span className="text-xs font-bold text-emerald-400">Low</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 flex-1 bg-white/2 border-white/5">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">Sequence Analysis</h3>
            <div className="space-y-4">
              {[
                { label: 'Exon Identification', value: 'Complete', icon: <Layers size={14} /> },
                { label: 'SNP Mapping', value: 'In Progress', icon: <Search size={14} /> },
                { label: 'Phylogenetic Sync', value: 'Ready', icon: <Activity size={14} /> },
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-2 p-3 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-500">
                      {item.icon} <span className="text-[8px] font-bold uppercase">{item.label}</span>
                    </div>
                    <span className="text-[8px] font-bold text-cyan-400">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-start gap-3">
            <Info size={16} className="text-cyan-400 mt-1 shrink-0" />
            <p className="text-[10px] text-slate-500 leading-relaxed italic">
              BioLink utilizes advanced visualization algorithms to map genomic sequences in real-time for researchers.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
