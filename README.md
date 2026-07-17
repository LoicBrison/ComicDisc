# ComicDisc

ComicDisc est une Discord Activity de production en TypeScript/Vite qui recrée l'esprit de Microsoft Comic Chat : les messages deviennent des cases de bande dessinée avec personnages, bulles, émotions et commandes IRC comme `/me`.

Microsoft a publié le code source historique de Comic Chat sous licence MIT en juillet 2026 : <https://github.com/microsoft/comic-chat>. Cette Activity ne vendore pas le code Win32 original ; elle fournit une base web moderne prête à intégrer des assets ou un moteur porté depuis ce dépôt.

## Fonctionnalités

- UI responsive façon comic strip, optimisée pour l'iframe Discord Activity.
- Sélection de personnage persistée localement.
- Historique local des messages, limité par `VITE_MAX_MESSAGES`.
- Détection d'humeur pour adapter la mise en scène des cases.
- Support de la commande IRC `/me`.
- Intégration Discord Embedded App SDK via dépendance npm, avec timeout et fallback local.
- Échappement HTML systématique avant rendu des messages utilisateur.

## Prérequis

- Node.js 22+ recommandé.
- Une application Discord configurée dans le Developer Portal pour l'exécution en Activity.
- Une URL HTTPS publique pendant le développement Discord, par exemple via un tunnel.

## Démarrage local

```bash
npm install
cp .env.example .env
npm run dev
```

Sans `VITE_DISCORD_CLIENT_ID`, ComicDisc fonctionne en mode local pour développer l'interface.

## Configuration Discord Activity

1. Crée une application dans le Developer Portal Discord.
2. Active Embedded App SDK / Activity et configure l'URL HTTPS de ton déploiement ou tunnel Vite.
3. Ajoute l'identifiant client dans `.env` :

```bash
VITE_DISCORD_CLIENT_ID=ton_client_id
```

Variables disponibles :

| Variable | Défaut | Description |
| --- | ---: | --- |
| `VITE_DISCORD_CLIENT_ID` | vide | Client ID de l'application Discord. |
| `VITE_MAX_MESSAGES` | `48` | Nombre maximal de cases conservées localement. |
| `VITE_DISCORD_SDK_TIMEOUT_MS` | `8000` | Timeout de démarrage du SDK Discord. |

## Commandes

```bash
npm run typecheck
npm run build
npm run preview
```

## Production

- Servir `dist/` derrière HTTPS.
- Configurer l'URL exacte dans le Developer Portal Discord.
- Surveiller les erreurs d'initialisation SDK : l'app garde un fallback local mais logue l'erreur côté navigateur.
- Ne jamais stocker de secret dans les variables `VITE_*`, car elles sont exposées au client.
