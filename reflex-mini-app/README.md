# Reflex 250ms — Mini App (World App)

MVP d’un mini‑jeu **skill‑based** prêt pour World App. Objectif : taper dès que l’écran passe **VERT**.
Cinq manches — viser une **moyenne < 250 ms**. Parfait pour un premier déploiement **le jour même**.

## Démarrer

```bash
pnpm i    # ou npm i / yarn
cp .env.example .env.local
# Remplir NEXT_PUBLIC_WORLD_APP_ID et WORLD_API_KEY (optionnel pour paiements plus tard)
pnpm dev
```

Ouvrir l’URL locale via un tunnel (Ngrok/Zrok/Tunnelmole) et tester dans **World App** (QR code via Dev Portal).

## Structure

- `app/` — UI Next.js 15 avec `@worldcoin/minikit-react`
- `components/Game.tsx` — logique simple du jeu de réflexe
- `lib/minikit.ts` — provider MiniKit
- `pages/api/initiate-payment.ts` & `confirm-payment.ts` — stubs pour intégrer `pay` plus tard

## Remarques
- Paiements non activés dans ce MVP (stubs présents). Ajoutez la whitelist `RECEIVER_ADDRESS` et implémentez la vérif transaction.
- Auth SIWE optionnelle pour v1 (à ajouter au besoin).
- Respecte les guidelines : jeu **de compétence** (pas de hasard rémunéré).
