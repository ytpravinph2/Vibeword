
import React, { useState } from 'react';
import { 
  Database, 
  Shield, 
  Globe, 
  CloudLightning, 
  Search, 
  Plus, 
  MoreVertical, 
  ExternalLink,
  ChevronRight,
  Terminal as TerminalIcon
} from 'lucide-react';

type FirebaseTab = 'auth' | 'database' | 'hosting' | 'functions';

export const FirebaseStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FirebaseTab>('database');

  const renderAuth = () => (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
      <div className="flex justify-between items-center mb-4">
        <div className="relative flex-1 mr-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={14} />
          <input 
            type="text" 
            placeholder="Search users..." 
            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-orange-500/50"
          />
        </div>
        <button className="bg-orange-600 hover:bg-orange-500 text-white text-[10px] font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
          <Plus size={14} /> ADD USER
        </button>
      </div>
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="text-white/40 border-b border-white/5">
            <th className="pb-2 font-medium">Identifier</th>
            <th className="pb-2 font-medium">Providers</th>
            <th className="pb-2 font-medium">Created</th>
            <th className="pb-2 font-medium">Signed In</th>
            <th className="pb-2 font-medium">User UID</th>
          </tr>
        </thead>
        <tbody className="text-white/70">
          {[
            { email: 'vibe@master.io', provider: 'google', created: 'Oct 12, 2023', signedIn: '2 mins ago', uid: 'vB9x...4k2L' },
            { email: 'dev@cyberpunk.net', provider: 'github', created: 'Jan 05, 2024', signedIn: '1 hour ago', uid: 'pW3m...8n1Q' },
            { email: 'guest_user_99', provider: 'anonymous', created: 'Today', signedIn: 'Just now', uid: 'aZ0p...1x9Y' },
          ].map((user, i) => (
            <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
              <td className="py-3 font-medium text-orange-400">{user.email}</td>
              <td className="py-3 capitalize">{user.provider}</td>
              <td className="py-3">{user.created}</td>
              <td className="py-3">{user.signedIn}</td>
              <td className="py-3 font-mono text-[10px]">{user.uid}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderDatabase = () => (
    <div className="flex h-full gap-4 animate-in fade-in slide-in-from-bottom-2">
      <div className="w-1/3 border-r border-white/5 pr-4 space-y-2">
        <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-2 flex justify-between">
          <span>Collections</span>
          <Plus size={12} className="cursor-pointer hover:text-white" />
        </div>
        {['users', 'messages', 'vibe_stats', 'active_sessions'].map(col => (
          <div key={col} className={`p-2 rounded cursor-pointer text-xs flex items-center gap-2 transition-colors ${col === 'messages' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 'text-white/50 hover:bg-white/5'}`}>
            <Database size={14} />
            {col}
          </div>
        ))}
      </div>
      <div className="flex-1 space-y-4">
        <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/10">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-white/40">messages /</span>
            <span className="font-bold text-orange-400 underline decoration-orange-500/30">msg_77219x</span>
          </div>
          <div className="flex gap-2">
            <button className="p-1.5 hover:bg-white/10 rounded transition-colors text-white/40 hover:text-white"><MoreVertical size={14} /></button>
          </div>
        </div>
        <div className="bg-black/40 border border-white/5 rounded-xl p-4 font-mono text-[11px] leading-relaxed">
          <div className="flex gap-2 mb-1">
            <span className="text-purple-400">content:</span>
            <span className="text-green-400">"Vibe coding is the future of development! 🔥"</span>
          </div>
          <div className="flex gap-2 mb-1">
            <span className="text-purple-400">senderId:</span>
            <span className="text-green-400">"user_vB9x"</span>
          </div>
          <div className="flex gap-2 mb-1">
            <span className="text-purple-400">timestamp:</span>
            <span className="text-blue-400">1704523192000</span>
          </div>
          <div className="flex gap-2 mb-1">
            <span className="text-purple-400">isRead:</span>
            <span className="text-orange-400">true</span>
          </div>
          <div className="mt-4 flex gap-2">
             <button className="text-[10px] bg-orange-500/20 text-orange-400 border border-orange-500/30 px-3 py-1 rounded hover:bg-orange-500/30 transition-all">+ Add Field</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHosting = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
      <div className="bg-gradient-to-br from-orange-500/20 to-yellow-500/10 border border-orange-500/30 p-6 rounded-2xl flex justify-between items-center shadow-lg shadow-orange-500/5">
        <div>
          <h3 className="text-lg font-bold mb-1 flex items-center gap-2">
            <Globe size={20} className="text-orange-400" />
            vibecode-ai-prod.web.app
          </h3>
          <p className="text-xs text-white/50">Current Deployment: v1.2.4 (Active)</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold transition-all flex items-center gap-2">
            <ExternalLink size={14} /> VIEW LIVE
          </button>
          <button className="px-4 py-2 bg-orange-600 hover:bg-orange-500 rounded-lg text-xs font-black transition-all shadow-lg shadow-orange-600/20">
            DEPLOY NOW
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Release History</h4>
        {[
          { version: 'v1.2.4', time: '12m ago', author: 'John Doe', status: 'Live' },
          { version: 'v1.2.3', time: '2h ago', author: 'Sarah Admin', status: 'Rolled Back' },
          { version: 'v1.2.2', time: '1d ago', author: 'John Doe', status: 'Archived' },
        ].map((rel, i) => (
          <div key={i} className="flex items-center justify-between p-3 border border-white/5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-orange-400 w-12">{rel.version}</span>
              <span className="text-[11px] text-white/60">{rel.time} by {rel.author}</span>
            </div>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${rel.status === 'Live' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-white/5 text-white/30'}`}>
              {rel.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderFunctions = () => (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
      <div className="grid grid-cols-2 gap-4">
        {[
          { name: 'onUserCreated', type: 'Trigger', region: 'us-central1', runtime: 'Node 20' },
          { name: 'processPayment', type: 'HTTPS', region: 'us-central1', runtime: 'Node 20' },
          { name: 'sendVibeNotification', type: 'PubSub', region: 'europe-west1', runtime: 'Python 3.11' },
          { name: 'cleanupSessions', type: 'Schedule', region: 'us-east1', runtime: 'Node 20' },
        ].map((fn, i) => (
          <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl hover:border-orange-500/40 transition-all cursor-pointer group">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <CloudLightning size={16} className="text-yellow-400" />
                <h4 className="text-sm font-bold group-hover:text-orange-400 transition-colors">{fn.name}</h4>
              </div>
              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white/50">{fn.region}</span>
            </div>
            <div className="flex items-center gap-4 text-[10px] text-white/40">
              <span className="flex items-center gap-1"><TerminalIcon size={12} /> {fn.runtime}</span>
              <span className="bg-orange-500/20 text-orange-400 px-1.5 rounded">{fn.type}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-white/5 pt-4">
        <h4 className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-4">Live Execution Logs</h4>
        <div className="bg-black/60 rounded-lg p-4 font-mono text-[10px] text-white/50 h-32 overflow-y-auto border border-white/5">
          <p><span className="text-blue-500">14:22:10.432</span> [onUserCreated] Function execution started</p>
          <p><span className="text-blue-500">14:22:11.102</span> [onUserCreated] Successfully updated profile doc for vB9x</p>
          <p><span className="text-green-500">14:22:11.103</span> [onUserCreated] Function execution finished with status: 'ok'</p>
          <p><span className="text-blue-500">14:24:00.000</span> [cleanupSessions] Periodic cleanup initiated...</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-slate-950/40 backdrop-blur-xl animate-in slide-in-from-left duration-500 border-r border-white/10 w-full max-w-4xl mx-auto shadow-2xl">
      {/* Firebase Toolbar */}
      <div className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-black/20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
             <span className="text-lg font-black text-black">F</span>
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-widest text-orange-400">Firebase Studio</h2>
            <p className="text-[10px] font-medium text-white/30">Project: vibecode-ai-99</p>
          </div>
        </div>
        
        <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
          {(['auth', 'database', 'hosting', 'functions'] as FirebaseTab[]).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-[10px] font-bold uppercase transition-all flex items-center gap-2 ${activeTab === tab ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20' : 'text-white/40 hover:text-white/60'}`}
            >
              {tab === 'auth' && <Shield size={12} />}
              {tab === 'database' && <Database size={12} />}
              {tab === 'hosting' && <Globe size={12} />}
              {tab === 'functions' && <CloudLightning size={12} />}
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content View */}
      <div className="flex-1 p-8 overflow-y-auto">
        {activeTab === 'auth' && renderAuth()}
        {activeTab === 'database' && renderDatabase()}
        {activeTab === 'hosting' && renderHosting()}
        {activeTab === 'functions' && renderFunctions()}
      </div>
      
      {/* Footer Info */}
      <div className="h-10 border-t border-white/5 bg-black/40 px-8 flex items-center justify-between text-[10px] font-mono text-white/20">
        <div className="flex gap-4">
          <span>Project ID: vibecode-ai-99</span>
          <span className="text-green-500/50">Usage: 4.2% (Spark Plan)</span>
        </div>
        <div className="flex gap-4 items-center">
          <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> All Systems Operational</span>
          <button className="text-orange-400/50 hover:text-orange-400 transition-colors">Documentation</button>
        </div>
      </div>
    </div>
  );
};
