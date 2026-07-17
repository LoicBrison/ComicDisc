export interface AppConfig {
  discordClientId?: string;
  maxMessages: number;
  sdkTimeoutMs: number;
}

function readPositiveInt(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export const config: AppConfig = {
  discordClientId: import.meta.env.VITE_DISCORD_CLIENT_ID,
  maxMessages: readPositiveInt(import.meta.env.VITE_MAX_MESSAGES, 48),
  sdkTimeoutMs: readPositiveInt(import.meta.env.VITE_DISCORD_SDK_TIMEOUT_MS, 8000)
};
