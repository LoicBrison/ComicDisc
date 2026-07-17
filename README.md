# ComicDisc

ComicDisc est une Discord Activity en TypeScript/Vite qui recrée l'esprit de Microsoft Comic Chat : les messages deviennent des cases de bande dessinée avec personnages, bulles, émotions et commandes IRC comme `/me`.

Microsoft a publié le code source historique de Comic Chat sous licence MIT en juillet 2026 : <https://github.com/microsoft/comic-chat>. Cette Activity ne vendore pas le code Win32 original ; elle fournit une base web moderne prête à intégrer des assets ou un moteur porté depuis ce dépôt.

## Démarrage

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Configuration Discord Activity

1. Crée une application dans le Developer Portal Discord.
2. Active Embedded App SDK / Activity et configure l'URL de ton tunnel HTTPS Vite.
3. Ajoute l'identifiant client dans `.env` :

```bash
VITE_DISCORD_CLIENT_ID=ton_client_id
```

Sans cette variable, ComicDisc fonctionne en mode local pour développer l'interface.
