export type DiscordConnectionState = 'local' | 'connecting' | 'connected' | 'unavailable';

export interface DiscordConnection {
  state: DiscordConnectionState;
  details: string;
}

export async function connectDiscord(clientId: string | undefined, timeoutMs: number): Promise<DiscordConnection> {
  if (!clientId) {
    return { state: 'local', details: 'Mode local — ajoute VITE_DISCORD_CLIENT_ID pour Discord.' };
  }

  try {
    const { DiscordSDK } = await import('@discord/embedded-app-sdk');
    const sdk = new DiscordSDK(clientId);
    await withTimeout(sdk.ready(), timeoutMs);
    return { state: 'connected', details: 'Connecté comme Discord Activity — prêt à partager le strip.' };
  } catch (error) {
    console.error('Discord SDK initialization failed', error);
    return { state: 'unavailable', details: 'Discord SDK indisponible, l’activité continue en mode local.' };
  }
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Discord SDK timed out after ${timeoutMs}ms`)), timeoutMs);
  });

  try {
    return await Promise.race([promise, timeout]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
