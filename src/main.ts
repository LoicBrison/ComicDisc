import { config } from './config';
import { createMessage, formatTime, seedMessages } from './comicEngine';
import { connectDiscord } from './discord';
import { loadAuthor, loadMessages, saveAuthor, saveMessages } from './storage';
import type { Character, ComicMessage, Mood } from './types';
import './styles.css';

const characters: Character[] = [
  { name: 'Pixel', palette: '#ffd166', accent: '#ef476f' },
  { name: 'Bulle', palette: '#8ecae6', accent: '#219ebc' },
  { name: 'Casey', palette: '#caffbf', accent: '#2d6a4f' },
  { name: 'RetroBot', palette: '#e0aaff', accent: '#7b2cbf' }
];

const persistedMessages = loadMessages();
const state = {
  author: loadAuthor(characters[0].name),
  messages: persistedMessages.length ? persistedMessages : seedMessages()
};

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) {
  throw new Error('Missing app root');
}

app.innerHTML = `
  <main class="shell">
    <section class="hero" aria-labelledby="title">
      <div>
        <p class="eyebrow">Discord Activity · Comic Chat revival</p>
        <h1 id="title">ComicDisc</h1>
        <p class="lede">Transforme les messages de ton salon vocal en strips rétro, bulles expressives et commandes IRC.</p>
      </div>
      <div class="status status-local" id="discord-status" role="status">Initialisation…</div>
    </section>

    <section class="stage" aria-live="polite">
      <div class="toolbar">
        <label>
          Personnage
          <select id="character-select"></select>
        </label>
        <div class="actions">
          <button id="demo-button" type="button">Scène démo</button>
          <button id="clear-button" type="button">Effacer</button>
        </div>
      </div>
      <div class="comic-grid" id="comic-grid"></div>
    </section>

    <form class="composer" id="composer">
      <input id="message-input" name="message" autocomplete="off" maxlength="180" placeholder="Écris un message, /me sourit, ou ajoute !!!" />
      <button type="submit">Envoyer</button>
    </form>
  </main>
`;

const grid = document.querySelector<HTMLDivElement>('#comic-grid');
const select = document.querySelector<HTMLSelectElement>('#character-select');
const form = document.querySelector<HTMLFormElement>('#composer');
const input = document.querySelector<HTMLInputElement>('#message-input');
const demoButton = document.querySelector<HTMLButtonElement>('#demo-button');
const clearButton = document.querySelector<HTMLButtonElement>('#clear-button');
const status = document.querySelector<HTMLDivElement>('#discord-status');

if (!grid || !select || !form || !input || !demoButton || !clearButton || !status) {
  throw new Error('ComicDisc UI failed to initialize');
}

const comicGrid = grid;
const characterSelect = select;
const composerForm = form;
const messageInput = input;
const demoSceneButton = demoButton;
const clearSceneButton = clearButton;
const discordStatus = status;

characterSelect.innerHTML = characters.map((character) => `<option value="${character.name}">${character.name}</option>`).join('');
characterSelect.value = state.author;
characterSelect.addEventListener('change', () => {
  state.author = characterSelect.value;
  saveAuthor(state.author);
});

composerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!messageInput.value.trim()) return;
  pushMessage(createMessage(state.author, messageInput.value));
  messageInput.value = '';
  messageInput.focus();
});

demoSceneButton.addEventListener('click', () => {
  const prompts = ['On dirait un salon IRC de 1996 !', '/me ajuste ses lunettes', 'Qui veut lancer une partie ?', 'SUPER idée !!'];
  const character = characters[Math.floor(Math.random() * characters.length)];
  const prompt = prompts[Math.floor(Math.random() * prompts.length)];
  pushMessage(createMessage(character.name, prompt));
});

clearSceneButton.addEventListener('click', () => {
  state.messages = seedMessages();
  saveMessages(state.messages);
  render();
});

function pushMessage(message: ComicMessage): void {
  state.messages = [...state.messages, message].slice(-config.maxMessages);
  saveMessages(state.messages);
  render();
}

function render(): void {
  comicGrid.innerHTML = state.messages.map(renderPanel).join('');
  comicGrid.scrollTo({ top: comicGrid.scrollHeight, behavior: 'smooth' });
}

function renderPanel(message: ComicMessage): string {
  const character = characters.find((candidate) => candidate.name === message.author) ?? characters[0];
  const action = message.body.startsWith('/me ') ? message.body.replace('/me ', `${message.author} `) : message.body;
  return `
    <article class="panel mood-${message.mood}" style="--palette:${character.palette};--accent:${character.accent}">
      <div class="burst">${moodIcon(message.mood)}</div>
      <div class="avatar" aria-hidden="true"><span>${character.name.slice(0, 1)}</span></div>
      <div class="bubble">
        <header><strong>${escapeHtml(message.author)}</strong><time datetime="${message.createdAt.toISOString()}">${formatTime(message.createdAt)}</time></header>
        <p>${escapeHtml(action)}</p>
      </div>
    </article>
  `;
}

function moodIcon(mood: Mood): string {
  return ({ happy: '★', thinking: '?', shout: '!', whisper: '…', system: 'i' })[mood];
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char] ?? char);
}

async function bootDiscord(): Promise<void> {
  discordStatus.textContent = 'Connexion Discord…';
  discordStatus.className = 'status status-connecting';
  const connection = await connectDiscord(config.discordClientId, config.sdkTimeoutMs);
  discordStatus.textContent = connection.details;
  discordStatus.className = `status status-${connection.state}`;
}

render();
bootDiscord();
