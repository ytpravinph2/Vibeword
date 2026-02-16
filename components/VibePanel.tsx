
import React, { useState } from 'react';
import { Trophy, Music, Brain, Zap, Play, Pause, Flame } from 'lucide-react';
import { UserStats, FlowState } from '../types';

interface VibePanelProps {
  stats: UserStats;
  flow: FlowState;
  onExplain: () => void;
  onRefactor: () => void;
  toggleFlow: () => void;
}

export const VibePanel: React.FC<VibePanelProps> = ({ stats, flow, onExplain, onRefactor, toggleFlow }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<'ai' | 'stats' | 'music'>('ai');

  const progress = (stats.xp % 100);

  return (
    <div className="w-80 h-full border-l border-white/10 flex flex-col bg-slate-900/50 backdrop-blur-md">
      <div className="flex border-b border-white/10">
        <button 
          onClick={() => setActiveTab('ai')}
          className={`flex-1 p-3 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === 'ai' ? 'text-cyan-400 bg-white/5' : 'text-white/40'}`}
        >
          AI Tool
        </button>
        <button 
          onClick={() => setActiveTab('stats')}
          className={`flex-1 p-3 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === 'stats' ? 'text-purple-400 bg-white/5' : 'text-white/40'}`}
        >
          Stats
        </button>
        <button 
          onClick={() => setActiveTab('music')}
          className={`flex-1 p-3 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === 'music' ? 'text-pink-400 bg-white/5' : 'text-white/40'}`}
        >
          Vibe
        </button>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        {activeTab === 'ai' && (
          <div className="space-y-4">
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <h3 className="text-sm font-bold flex items-center gap-2 mb-2">
                <Brain size={16} className="text-cyan-400" />
                Gemini Intelligence
              </h3>
              <p className="text-xs text-white/50 mb-4">Select code to analyze or generate.</p>
              <div className="grid grid-cols-1 gap-2">
                <button 
                  onClick={onExplain}
                  className="w-full py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-xs rounded-lg border border-cyan-500/30 transition-all flex items-center justify-center gap-2"
                >
                  <Zap size={14} /> Explain Code
                </button>
                <button 
                  onClick={onRefactor}
                  className="w-full py-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 text-xs rounded-lg border border-purple-500/30 transition-all flex items-center justify-center gap-2"
                >
                  <Trophy size={14} /> Refactor Cleanly
                </button>
              </div>
            </div>

            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <h3 className="text-sm font-bold flex items-center gap-2 mb-3">
                <Flame size={16} className="text-orange-500" />
                Flow State
              </h3>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/50">Current Session</span>
                <span className="text-sm font-mono text-orange-400">
                  {Math.floor(flow.duration / 60)}:{(flow.duration % 60).toString().padStart(2, '0')}
                </span>
              </div>
              <button 
                onClick={toggleFlow}
                className={`w-full py-2 ${flow.isActive ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-orange-500/20 text-orange-400 border-orange-500/30'} text-xs rounded-lg border transition-all flex items-center justify-center gap-2`}
              >
                {flow.isActive ? 'Pause Flow' : 'Enter Flow State'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-24 h-24 rounded-full border-4 border-white/5 flex items-center justify-center">
                  <span className="text-3xl font-black text-white">{stats.level}</span>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-yellow-500 p-1.5 rounded-full border-2 border-slate-900">
                  <Trophy size={14} className="text-black" />
                </div>
              </div>
              <h4 className="mt-4 font-bold text-lg">Senior Vibe Architect</h4>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/50">
                <span>XP Progress</span>
                <span>{stats.xp} / {(stats.level + 1) * 100}</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                <div className="text-orange-500 mb-1"><Flame size={18} /></div>
                <div className="text-xl font-bold">{stats.streak}</div>
                <div className="text-[10px] text-white/40 uppercase font-bold tracking-tighter">Day Streak</div>
              </div>
              <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                <div className="text-cyan-400 mb-1"><Zap size={18} /></div>
                <div className="text-xl font-bold">{stats.linesCoded.toLocaleString()}</div>
                <div className="text-[10px] text-white/40 uppercase font-bold tracking-tighter">Lines Coded</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'music' && (
          <div className="space-y-4">
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center">
                  <Music size={24} className="text-pink-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">Lofi Coding Session</h4>
                  <p className="text-xs text-white/50">Chill Study Beats</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 h-1 bg-white/10 rounded-full relative">
                  <div className="absolute top-0 left-0 h-full w-1/3 bg-pink-500 rounded-full" />
                </div>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
                </button>
              </div>
            </div>
            
            <div className="space-y-2">
              <h5 className="text-[10px] font-bold text-white/40 uppercase mb-2">Ambient Backgrounds</h5>
              {['Cyberpunk Rain', 'Forest Cabin', 'Coffee Shop', 'Deep Space'].map(track => (
                <button 
                  key={track}
                  className="w-full p-2 text-left text-xs bg-white/5 hover:bg-white/10 rounded border border-transparent hover:border-white/10 transition-all"
                >
                  {track}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
