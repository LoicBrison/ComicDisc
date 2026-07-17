import { createMessage, formatTime, seedMessages } from './comicEngine';
import type { Character, ComicMessage, Mood } from './types';
import './styles.css';

const clientId = import.meta.env.VITE_DISCORD_CLIENT_ID as string | undefined;

const characters: Character[] = [
  { name: 'Pixel', palette: '#ffd166', accent: '#ef476f' },
  { name: 'Bulle', palette: '#8ecae6', accent: '#219ebc' },
  { name: 'Casey', palette: '#caffbf', accent: '#2d6a4f' },
  { name: 'RetroBot', palette: '#e0aaff', accent: '#7b2cbf' }
];

const state = {
  author: localStorage.getItem('comicdisc.author') || characters[0].name,
  messages: seedMessages()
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
      <div class="status" id="discord-status">Mode local — ajoute <code>VITE_DISCORD_CLIENT_ID</code> pour Discord.</div>
    </section>

    <section class="stage" aria-live="polite">
      <div class="toolbar">
        <label>
          Personnage
          <select id="character-select"></select>
        </label>
        <button id="demo-button" type="button">Scène démo</button>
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
const status = document.querySelector<HTMLDivElement>('#discord-status');

if (!grid || !select || !form || !input || !demoButton || !status) {
  throw new Error('ComicDisc UI failed to initialize');
}

const comicGrid = grid;
const characterSelect = select;
const composerForm = form;
const messageInput = input;
const demoSceneButton = demoButton;
const discordStatus = status;

characterSelect.innerHTML = characters.map((character) => `<option value="${character.name}">${character.name}</option>`).join('');
characterSelect.value = state.author;
characterSelect.addEventListener('change', () => {
  state.author = characterSelect.value;
  localStorage.setItem('comicdisc.author', state.author);
});

composerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!messageInput.value.trim()) return;
  pushMessage(createMessage(state.author, messageInput.value));
  messageInput.value = '';
});

demoSceneButton.addEventListener('click', () => {
  const prompts = ['On dirait un salon IRC de 1996 !', '/me ajuste ses lunettes', 'Qui veut lancer une partie ?', 'SUPER idée !!'];
  pushMessage(createMessage(characters[Math.floor(Math.random() * characters.length)].name, prompts[Math.floor(Math.random() * prompts.length)]));
});

function pushMessage(message: ComicMessage): void {
  state.messages = [...state.messages, message].slice(-12);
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
        <header><strong>${escapeHtml(message.author)}</strong><time>${formatTime(message.createdAt)}</time></header>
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
  if (!clientId) return;
  type DiscordSdkModule = { DiscordSDK: new (clientId: string) => { ready: () => Promise<void> } };
  const loadSdk = new Function('return import("https://esm.sh/@discord/embedded-app-sdk@2.5.0")') as () => Promise<DiscordSdkModule>;
  const { DiscordSDK } = await loadSdk();
  const sdk = new DiscordSDK(clientId);
  await sdk.ready();
  discordStatus.textContent = 'Connecté comme Discord Activity — prêt à partager le strip.';
}

render();
bootDiscord().catch((error: unknown) => {
  console.error(error);
  discordStatus.textContent = 'Discord SDK indisponible, l’activité continue en mode local.';
});
