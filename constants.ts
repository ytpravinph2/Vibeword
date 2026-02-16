
import { Theme } from './types';

export const THEMES: Record<Theme, { bg: string, accent: string, text: string, sidebar: string, editor: string }> = {
  cyberpunk: {
    bg: 'bg-slate-950',
    accent: 'text-cyan-400',
    text: 'text-cyan-100',
    sidebar: 'bg-slate-900',
    editor: 'bg-slate-950'
  },
  midnight: {
    bg: 'bg-[#0a0a0a]',
    accent: 'text-indigo-500',
    text: 'text-gray-300',
    sidebar: 'bg-[#121212]',
    editor: 'bg-[#050505]'
  },
  minimalist: {
    bg: 'bg-neutral-50',
    accent: 'text-black',
    text: 'text-neutral-900',
    sidebar: 'bg-neutral-100',
    editor: 'bg-white'
  },
  sakura: {
    bg: 'bg-pink-50',
    accent: 'text-pink-500',
    text: 'text-pink-900',
    sidebar: 'bg-pink-100',
    editor: 'bg-white'
  }
};

export const INITIAL_FILES = [
  { id: '1', name: 'App.tsx', language: 'typescript', content: `import React from 'react';\n\nconst App = () => {\n  return (\n    <div className="p-4">\n      <h1 className="text-2xl font-bold">Welcome to VibeCode!</h1>\n      <p>Start vibe coding with AI.</p>\n    </div>\n  );\n};\n\nexport default App;` },
  { id: '2', name: 'main.css', language: 'css', content: `body {\n  margin: 0;\n  padding: 0;\n  background: #000;\n}` },
];
