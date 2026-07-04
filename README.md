# OpenDesk

OpenDesk is a responsive student help platform built with React, TypeScript, Vite, Tailwind CSS, and React Router. Students can post anonymous questions, browse peer requests, answer questions, switch between light and dark themes, and use the interface in English or Georgian.

## Links

- Source code: https://github.com/Ketijobava/Open_Desk
- Live site: https://ketijobava.github.io/Open_Desk/

## Features

- Multi-page React app with Home, Login, Ask, Browse, Dashboard, and Question Details pages
- Functional components with React Hooks
- Navigation with React Router
- Axios-based data service for questions and answers
- Local Storage for user session, theme, language, questions, and responses
- Light and dark themes
- English and Georgian language switcher
- Animated page sections and modal policy window
- Responsive layout for desktop, tablet, and mobile screens

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- Axios
- Tailwind CSS
- Motion
- Lucide React

## Screenshots

### Home

![OpenDesk home page](screenshots/home.png)

### Sign In

![OpenDesk sign in page](screenshots/login.png)

### Browse Feed

![OpenDesk browse feed page](screenshots/browse.png)

### Dashboard

![OpenDesk dashboard page](screenshots/dashboard.png)

### Ask Question

![OpenDesk ask question page](screenshots/ask.png)

## Getting Started

```bash
npm install
npm run dev
```

The development server runs on:

```text
http://localhost:3000
```

## Build

```bash
npm run build
```

## Project Structure

```text
src/
  components/   Reusable interface components
  context/      Auth, theme, and language providers
  data/         Categories and translations
  hooks/        Shared React hooks
  pages/        Route-level pages
  services/     Axios API service
  types.ts      Shared TypeScript types
```

## Notes

The app stores demo data in Local Storage so it can be reviewed without a separate backend.
