export interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  idToRoman?: string;
  content: {
    type: 'list' | 'text' | 'key-value' | 'roadmap' | 'quote';
    items?: string[];
    text?: string;
    pairs?: { key: string; value: string }[];
    author?: string;
  };
}

export interface BibleSection {
  id: string;
  title: string;
  content: {
    subsections: {
      heading?: string;
      body: string | string[];
    }[];
  };
}

export enum ViewMode {
  HOME = 'HOME',
  DECK = 'DECK',
  BIBLE = 'BIBLE'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}