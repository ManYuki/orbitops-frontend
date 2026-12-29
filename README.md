# OrbitOps Frontend

A polished, responsive workspace dashboard built with React and Vite. OrbitOps gives a team a friendly overview of projects, tasks, weekly progress, and recent activity.

## Getting started

### Requirements
- Node.js 20.19+ or 22.12+
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available scripts

```bash
npm run dev       # Start the development server
npm run lint      # Run ESLint
npm run test      # Run tests in watch mode
npm run test:run  # Run tests once
npm run build     # Create a production build
npm run preview   # Preview the production build
```

## Project structure

```text
orbitops-frontend/
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── tests/
│   ├── app.test.jsx
│   └── setup.js
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Notes

The dashboard currently uses sample data in the frontend. It does not require a backend or external API. Google Fonts are loaded from the network; the app itself remains usable with system font fallbacks if that request is unavailable.

## Development Workflow

This project follows a Git branching strategy designed to support
controlled development and reliable deployments.

- `main`: Contains production-ready code.
- `develop`: Integrates completed development changes.
- `feature/*`: Used for individual features and improvements.

Changes are developed on feature branches and submitted through
pull requests before being merged into the development branch.
Verified changes are subsequently promoted to the main branch.
