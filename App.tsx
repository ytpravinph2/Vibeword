
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  FolderTree, 
  Search, 
  GitBranch, 
  Settings, 
  Play, 
  ChevronRight, 
  FileCode, 
  MoreHorizontal,
  X,
  Plus,
  MessageSquare,
  Users,
  Zap,
  Sparkles,
  Flame // Used as Firebase icon placeholder or similar
} from 'lucide-react';
import { Terminal } from './components/Terminal';
import { VibePanel } from './components/VibePanel';
import { FirebaseStudio } from './components/FirebaseStudio';
import { INITIAL_FILES } from './constants';
import { FileNode, UserStats, FlowState, ChatMessage } from './types';
import { generateCodeAdvice, getAutocomplete } from './services/geminiService';

type SidebarTab = 'explorer' | 'search' | 'git' | 'firebase' | 'chat' | 'settings';

const App: React.FC = () => {
  const [activeSidebarTab, setActiveSidebarTab] = useState<SidebarTab>('explorer');
  const [files, setFiles] = useState<FileNode[]>(INITIAL_FILES);
  const [activeFileId, setActiveFileId] = useState<string>(INITIAL_FILES[0].id);
  const [stats, setStats] = useState<UserStats>({ level: 4, xp: 420, streak: 12, linesCoded: 12450 });
  const [flow, setFlow] = useState<FlowState>({ isActive: false, startTime: null, duration: 0 });
  const [aiOutput, setAiOutput] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [showCollab, setShowCollab] = useState(false);
  
  // Autocomplete states
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);

  const activeFile = files.find(f => f.id === activeFileId) || files[0];

  // Flow State logic
  useEffect(() => {
    let interval: any;
    if (flow.isActive) {
      interval = setInterval(() => {
        setFlow(prev => ({ ...prev, duration: prev.duration + 1 }));
        setStats(prev => ({ ...prev, xp: prev.xp + 0.1 })); // Coding passive XP
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [flow.isActive]);

  // Handle Autocomplete Fetching (Debounced)
  useEffect(() => {
    if (!activeFile.content || !textareaRef.current) return;
    
    const timeoutId = setTimeout(async () => {
      if (suggestion) return; // Don't fetch if one is already visible
      
      const before = activeFile.content.substring(0, cursorPos);
      const after = activeFile.content.substring(cursorPos);
      
      // Only fetch if we are at the end of a line or after some non-whitespace
      if (before.trim().length > 0 && (before.endsWith('\n') || before.endsWith(' '))) {
        const result = await getAutocomplete(before, after);
        if (result && result.trim()) {
          setSuggestion(result);
        }
      }
    }, 1200);

    return () => clearTimeout(timeoutId);
  }, [activeFile.content, cursorPos, suggestion]);

  const handleEditorChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    const newPos = e.target.selectionStart;
    setFiles(prev => prev.map(f => f.id === activeFileId ? { ...f, content: newContent } : f));
    setCursorPos(newPos);
    setSuggestion(null); // Clear suggestion on type
    
    // Reward for typing
    if (newContent.length % 10 === 0) {
      setStats(prev => ({ ...prev, linesCoded: prev.linesCoded + 1, xp: prev.xp + 1 }));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab' && suggestion) {
      e.preventDefault();
      const before = activeFile.content.substring(0, cursorPos);
      const after = activeFile.content.substring(cursorPos);
      const newContent = before + suggestion + after;
      
      setFiles(prev => prev.map(f => f.id === activeFileId ? { ...f, content: newContent } : f));
      setSuggestion(null);
      const newCursorPos = cursorPos + suggestion.length;
      setCursorPos(newCursorPos);
      
      // Small XP boost for using AI
      setStats(prev => ({ ...prev, xp: prev.xp + 5 }));

      // Set selection after React updates the DOM
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = newCursorPos;
          textareaRef.current.selectionEnd = newCursorPos;
        }
      }, 0);
    } else if (e.key === 'Escape') {
      setSuggestion(null);
    }
  };

  const handleScroll = () => {
    if (textareaRef.current && ghostRef.current) {
      ghostRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleAiAction = async (mode: 'explain' | 'refactor' | 'debug') => {
    setIsAiLoading(true);
    setAiOutput(null);
    const result = await generateCodeAdvice(activeFile.content, mode);
    setAiOutput(result || "Could not generate analysis.");
    setIsAiLoading(false);
    setStats(prev => ({ ...prev, xp: prev.xp + 25 }));
  };

  const toggleFlow = () => {
    setFlow(prev => ({
      isActive: !prev.isActive,
      startTime: !prev.isActive ? Date.now() : prev.startTime,
      duration: prev.isActive ? prev.duration : 0
    }));
  };

  return (
    <div className="h-screen w-screen bg-[#020617] text-white flex flex-col overflow-hidden select-none">
      {/* Top Header */}
      <header className="h-10 border-b border-white/5 flex items-center justify-between px-4 bg-slate-950/80 backdrop-blur-sm z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-gradient-to-br from-cyan-400 to-purple-500 rounded flex items-center justify-center font-black text-[10px] text-black">V</div>
            <span className="text-xs font-bold tracking-tighter uppercase text-white/80">VibeCode AI</span>
          </div>
          <div className="h-4 w-[1px] bg-white/10" />
          <nav className="flex items-center gap-4 text-[11px] font-medium text-white/40">
            {['File', 'Edit', 'Selection', 'View', 'Go', 'Run', 'Terminal', 'Help'].map(m => (
              <button key={m} className="hover:text-white transition-colors">{m}</button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-[10px] font-bold bg-white/5 px-2 py-1 rounded-full border border-white/10">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            LIVE EDITING
          </div>
          <button 
            onClick={() => setShowCollab(!showCollab)}
            className="flex items-center gap-2 text-xs font-medium text-white/50 hover:text-white transition-colors"
          >
            <Users size={14} />
            <span>2 Collaborators</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar icons */}
        <aside className="w-12 border-r border-white/5 flex flex-col items-center py-4 gap-6 bg-slate-950">
          <button 
            onClick={() => setActiveSidebarTab('explorer')}
            className={`transition-all ${activeSidebarTab === 'explorer' ? 'text-cyan-400 scale-110' : 'text-white/40 hover:text-white/70'}`}
          >
            <FolderTree size={22} strokeWidth={1.5} />
          </button>
          <button 
             onClick={() => setActiveSidebarTab('search')}
             className={`transition-all ${activeSidebarTab === 'search' ? 'text-cyan-400 scale-110' : 'text-white/40 hover:text-white/70'}`}
          >
            <Search size={22} strokeWidth={1.5} />
          </button>
          <button 
             onClick={() => setActiveSidebarTab('git')}
             className={`transition-all ${activeSidebarTab === 'git' ? 'text-cyan-400 scale-110' : 'text-white/40 hover:text-white/70'}`}
          >
            <GitBranch size={22} strokeWidth={1.5} />
          </button>
          <button 
             onClick={() => setActiveSidebarTab('firebase')}
             className={`transition-all ${activeSidebarTab === 'firebase' ? 'text-orange-500 scale-110' : 'text-white/40 hover:text-white/70'}`}
          >
            <Flame size={22} strokeWidth={1.5} />
          </button>
          <div className="flex-1" />
          <button 
             onClick={() => setActiveSidebarTab('chat')}
             className={`transition-all ${activeSidebarTab === 'chat' ? 'text-cyan-400 scale-110' : 'text-white/40 hover:text-white/70'}`}
          >
            <MessageSquare size={22} strokeWidth={1.5} />
          </button>
          <button 
             onClick={() => setActiveSidebarTab('settings')}
             className={`transition-all ${activeSidebarTab === 'settings' ? 'text-cyan-400 scale-110' : 'text-white/40 hover:text-white/70'}`}
          >
            <Settings size={22} strokeWidth={1.5} />
          </button>
        </aside>

        {/* Dynamic Left Panel */}
        {activeSidebarTab === 'explorer' && (
          <aside className="w-56 border-r border-white/5 flex flex-col bg-slate-950/30 animate-in slide-in-from-left duration-300">
            <div className="p-3 text-[10px] font-bold uppercase tracking-widest text-white/30 flex justify-between items-center">
              <span>Explorer</span>
              <Plus size={14} className="cursor-pointer hover:text-white" />
            </div>
            <div className="flex-1 overflow-y-auto px-2 space-y-1">
              {files.map(file => (
                <button 
                  key={file.id}
                  onClick={() => setActiveFileId(file.id)}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-xs transition-colors ${activeFileId === file.id ? 'bg-cyan-500/10 text-cyan-400' : 'text-white/40 hover:bg-white/5'}`}
                >
                  <FileCode size={14} />
                  <span>{file.name}</span>
                </button>
              ))}
            </div>
          </aside>
        )}

        {/* Editor or Studio View */}
        <main className="flex-1 flex flex-col min-w-0 bg-slate-950/20 relative">
          {activeSidebarTab === 'firebase' ? (
            <FirebaseStudio />
          ) : (
            <>
              {/* Tabs */}
              <div className="h-9 flex items-center bg-black/40 border-b border-white/5">
                {files.map(file => (
                  <div 
                    key={file.id} 
                    onClick={() => setActiveFileId(file.id)}
                    className={`h-full flex items-center px-4 gap-2 text-xs border-r border-white/5 cursor-pointer relative group ${activeFileId === file.id ? 'bg-slate-900 text-cyan-400' : 'text-white/30 bg-black/20 hover:text-white/60'}`}
                  >
                    {activeFileId === file.id && <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400" />}
                    <FileCode size={12} />
                    <span>{file.name}</span>
                    <X size={12} className="opacity-0 group-hover:opacity-100 hover:text-white" />
                  </div>
                ))}
              </div>

              <div className="flex-1 flex flex-col overflow-hidden relative">
                <div className="flex flex-1 relative overflow-hidden">
                  {/* Line Numbers */}
                  <div className="w-12 bg-black/20 text-right pr-4 py-4 text-white/10 font-mono text-sm leading-6 select-none border-r border-white/5 z-10">
                    {activeFile.content.split('\n').map((_, i) => (
                      <div key={i}>{i + 1}</div>
                    ))}
                  </div>

                  {/* Ghost Layer for Autocomplete */}
                  <div 
                    ref={ghostRef}
                    className="absolute left-12 right-0 top-0 bottom-0 p-4 pointer-events-none font-mono text-sm leading-6 whitespace-pre-wrap overflow-hidden text-transparent"
                  >
                    {activeFile.content.substring(0, cursorPos)}
                    {suggestion && (
                      <span className="text-white/30 italic">
                        {suggestion}
                        <span className="ml-2 bg-white/5 px-1 rounded text-[10px] text-white/40 border border-white/10">Tab to accept</span>
                      </span>
                    )}
                    {activeFile.content.substring(cursorPos)}
                  </div>

                  {/* Main Editor Text Area */}
                  <textarea
                    ref={textareaRef}
                    className="flex-1 bg-transparent p-4 outline-none resize-none font-mono text-sm leading-6 text-white/90 z-0 caret-cyan-400 relative"
                    spellCheck={false}
                    value={activeFile.content}
                    onChange={handleEditorChange}
                    onKeyDown={handleKeyDown}
                    onScroll={handleScroll}
                    onKeyUp={(e) => setCursorPos((e.target as HTMLTextAreaElement).selectionStart)}
                    onClick={(e) => setCursorPos((e.target as HTMLTextAreaElement).selectionStart)}
                  />
                </div>

                {/* Bottom Terminal Section */}
                <div className="h-48 border-t border-white/5">
                  <Terminal />
                </div>
                
                {/* AI Floating Indicator */}
                {suggestion && (
                  <div className="absolute bottom-[200px] right-8 flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-lg backdrop-blur-md animate-bounce shadow-lg shadow-cyan-500/10">
                    <Sparkles size={14} className="text-cyan-400" />
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">AI Completion Available</span>
                  </div>
                )}
              </div>
            </>
          )}

          {/* AI Result Overlay / Side Column */}
          {aiOutput && (
            <div className="absolute right-0 top-9 bottom-0 w-96 border-l border-white/10 bg-slate-900/95 backdrop-blur-xl p-4 overflow-y-auto animate-in slide-in-from-right duration-300 z-30">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm text-cyan-400 flex items-center gap-2">
                  <Zap size={16} /> Intelligence Analysis
                </h3>
                <button onClick={() => setAiOutput(null)} className="text-white/40 hover:text-white"><X size={18} /></button>
              </div>
              <div className="text-xs leading-relaxed text-white/80 whitespace-pre-wrap font-mono bg-black/30 p-4 rounded-lg border border-white/10">
                {aiOutput}
              </div>
            </div>
          )}
          
          {isAiLoading && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-40">
              <div className="w-16 h-16 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin mb-4" />
              <p className="text-cyan-400 font-bold animate-pulse">Syncing with Gemini Intelligence...</p>
              <p className="text-xs text-white/40 mt-2">Refactoring neural pathways</p>
            </div>
          )}
        </main>

        {/* Right Vibe Panel */}
        <VibePanel 
          stats={stats} 
          flow={flow} 
          onExplain={() => handleAiAction('explain')} 
          onRefactor={() => handleAiAction('refactor')}
          toggleFlow={toggleFlow}
        />
      </div>

      {/* Collaborator Overlays (Mock) */}
      {showCollab && (
        <div className="absolute top-12 right-12 bg-black/90 border border-white/10 rounded-xl p-4 shadow-2xl z-50 w-64 animate-in fade-in zoom-in duration-200">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40">Active Room</h4>
            <X size={14} className="cursor-pointer" onClick={() => setShowCollab(false)} />
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-[10px] font-black">JD</div>
              <div>
                <p className="text-xs font-bold">John Doe</p>
                <p className="text-[10px] text-green-500">Editing App.tsx</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-[10px] font-black">SA</div>
              <div>
                <p className="text-xs font-bold">Sarah Admin</p>
                <p className="text-[10px] text-white/40">Viewing Terminal</p>
              </div>
            </div>
          </div>
          <button className="w-full mt-4 py-2 bg-cyan-500 text-black text-[10px] font-black uppercase rounded hover:bg-cyan-400 transition-colors">
            Invite Pair Programmer
          </button>
        </div>
      )}

      {/* Footer / Status Bar */}
      <footer className="h-6 border-t border-white/5 bg-[#0a0f1d] flex items-center justify-between px-3 text-[10px] font-medium text-white/40">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-cyan-400/70">
            <GitBranch size={10} />
            <span>main*</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span>Prettier Active</span>
          </div>
        </div>
        <div className="flex items-center gap-4 uppercase tracking-tighter">
          <span>UTF-8</span>
          <span>TypeScript JSX</span>
          <span>Ln {activeFile.content.substring(0, cursorPos).split('\n').length}, Col {cursorPos - activeFile.content.lastIndexOf('\n', cursorPos - 1)}</span>
          <div className="bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20 font-bold">
            Vibe Level: High
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
