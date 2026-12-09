# StudyFlow

StudyFlow is a modern student productivity workspace for planning classes,
assignments, study sessions, and personal tasks in one place.

## Features

- Firebase email/password and Google authentication, including password reset
- Protected dashboard routes
- Dashboard overview with daily progress, overdue tasks, and upcoming schedule
- Monthly calendar and date-based task planning
- Task categories and priority levels
- Search, completion tracking, editing, and deletion
- Focus countdown timer with quick 25- and 50-minute presets
- Monthly productivity summary
- Light and dark dashboard themes
- Responsive public and account pages

## Technology

- React 19
- Vite 7
- Tailwind CSS 4
- React Router
- Firebase Authentication
- date-fns

## Local development

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

The Vite development server will print the local URL, typically
`http://localhost:5173`.

## Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Firebase setup

Create a Firebase web app and enable Email/Password and Google providers.
Copy `.env.example` to `.env` and fill in the Firebase web app values. The
configuration is exposed to the browser, so it is not a place for secrets.
Restrict authorized domains in Firebase Authentication, and make sure any
Firestore or Storage rules limit access to each user's own data.

For local testing, task data is stored in browser `localStorage`, separated
by authenticated user ID.

## License

This project is licensed under the [MIT License](LICENSE).
