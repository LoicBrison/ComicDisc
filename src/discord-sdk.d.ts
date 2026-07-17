declare module '@discord/embedded-app-sdk' {
  export class DiscordSDK {
    constructor(clientId: string);
    ready(): Promise<void>;
  }
}
