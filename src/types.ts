export type Mood = 'happy' | 'thinking' | 'shout' | 'whisper' | 'system';

export interface ComicMessage {
  id: string;
  author: string;
  body: string;
  mood: Mood;
  createdAt: Date;
}

export interface Character {
  name: string;
  palette: string;
  accent: string;
}
