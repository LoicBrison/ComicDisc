import type { ComicMessage } from './types';

const AUTHOR_KEY = 'comicdisc.author';
const MESSAGES_KEY = 'comicdisc.messages';

export function loadAuthor(fallback: string): string {
  return localStorage.getItem(AUTHOR_KEY) || fallback;
}

export function saveAuthor(author: string): void {
  localStorage.setItem(AUTHOR_KEY, author);
}

export function loadMessages(): ComicMessage[] {
  const raw = localStorage.getItem(MESSAGES_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as Array<Omit<ComicMessage, 'createdAt'> & { createdAt: string }>;
    return parsed.map((message) => ({ ...message, createdAt: new Date(message.createdAt) }));
  } catch {
    localStorage.removeItem(MESSAGES_KEY);
    return [];
  }
}

export function saveMessages(messages: ComicMessage[]): void {
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
}
