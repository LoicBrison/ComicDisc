import type { ComicMessage, Mood } from './types';

const moodMatchers: Array<[Mood, RegExp]> = [
  ['shout', /!{2,}|\b(aide|wow|incroyable|stop|vite)\b/i],
  ['thinking', /\?{1,}|\b(peut-être|pourquoi|comment|hmm)\b/i],
  ['whisper', /^\/me\b|\b(chut|secret)\b/i],
  ['happy', /\b(merci|haha|lol|super|yes|cool)\b/i]
];

export function inferMood(text: string): Mood {
  return moodMatchers.find(([, matcher]) => matcher.test(text))?.[0] ?? 'happy';
}

export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' }).format(date);
}

export function createMessage(author: string, body: string): ComicMessage {
  return {
    id: crypto.randomUUID(),
    author,
    body: body.trim(),
    mood: inferMood(body),
    createdAt: new Date()
  };
}

export function seedMessages(): ComicMessage[] {
  return [
    createMessage('MS Comic Chat', 'Bienvenue dans ComicDisc, une Activity Discord inspirée de Microsoft Comic Chat !'),
    createMessage('Pixel', 'Tape /me danse pour créer une case façon IRC.'),
    createMessage('Bulle', 'Les émotions changent avec la ponctuation ? Oui !!')
  ];
}
