
import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, ChevronRight } from 'lucide-react';

export const Terminal: React.FC = () => {
  const [lines, setLines] = useState<string[]>(['VibeCode v1.0.0 initializing...', 'System: All AI modules online.', 'User: guest@vibecode:~$ ']);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newLines = [...lines, `User: guest@vibecode:~$ ${input}`];
    
    // Simple command handling
    let response = "Command not found. Try 'help', 'git status', 'npm start'.";
    const cmd = input.toLowerCase().trim();

    if (cmd === 'help') response = "Available: help, git status, npm start, clear, vibe-stats";
    if (cmd.includes('git status')) response = "On branch main. Your branch is up to date. Nothing to commit.";
    if (cmd.includes('npm start')) response = "Starting Vibe Server... \nListening on localhost:3000\n🔥 HOT RELOAD ACTIVE";
    if (cmd === 'clear') {
      setLines(['User: guest@vibecode:~$ ']);
      setInput('');
      return;
    }

    setLines([...newLines, response]);
    setInput('');
  };

  return (
    <div className="h-full flex flex-col bg-black border-t border-white/10 text-xs font-mono p-2">
      <div className="flex items-center gap-2 mb-2 text-white/50 border-b border-white/5 pb-1">
        <TerminalIcon size={14} />
        <span>TERMINAL</span>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1">
        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap">{l}</div>
        ))}
      </div>
      <form onSubmit={handleCommand} className="flex items-center gap-1 mt-1">
        <ChevronRight size={14} className="text-green-500" />
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="bg-transparent border-none outline-none flex-1 text-white"
          autoFocus
        />
      </form>
    </div>
  );
};
