# M-Motors — Frontend

Interface client de la refonte digitale M-Motors (achat / location longue durée avec option d'achat).
Bachelor Développeur d'application Python, bloc "Développer une solution digitale".

Backend associé : [m-motors-backend](../m-motors-backend) · Backlog : projet Jira **MMOT** — https://tiraribadr.atlassian.net/jira/software/projects/MMOT/boards/68/backlog

## Stack

- React 18 + Vite
- CSS natif (design tokens en variables CSS, pas de framework imposé)
- Déploiement cible : Azure Static Web Apps (voir US-14)

## Démarrage local

```bash
npm install
cp .env.example .env.local      # adapter VITE_API_BASE_URL si besoin
npm run dev
```

Application disponible sur http://localhost:5173. Le backend (voir `m-motors-backend`) doit tourner sur http://localhost:8000.

## Build de production

```bash
npm run build
npm run preview
```

## Stratégie Git

Même modèle que le backend — Git Flow simplifié :

- `main` — code stable, déployable
- `develop` — branche d'intégration
- `feature/US-XX-nom-court` — une branche par user story

### User stories livrées dans ce dépôt

| Branche | Story Jira | Description |
|---|---|---|
| `feature/US-01-register` | [MMOT-7](https://tiraribadr.atlassian.net/browse/MMOT-7) | Formulaire de création de compte client |

## Direction visuelle

Univers "dossier véhicule" plutôt que template SaaS générique : fond blanc cassé chaud, accent cuivre/ambre unique (évoque un voyant de tableau de bord), typographie display condensée (Big Shoulders) + texte courant (IBM Plex Sans) + détails techniques en monospace (IBM Plex Mono), en écho au vocabulaire du cahier des charges ("dossier", "espace client").
