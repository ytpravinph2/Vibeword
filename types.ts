
export type Theme = 'cyberpunk' | 'midnight' | 'minimalist' | 'sakura';

export interface FileNode {
  id: string;
  name: string;
  content: string;
  language: string;
}

export interface UserStats {
  level: number;
  xp: number;
  streak: number;
  linesCoded: number;
}

export interface ChatMessage {
  role: 'user' | 'ai';
  text: string;
}

export interface FlowState {
  isActive: boolean;
  startTime: number | null;
  duration: number; // seconds
}
