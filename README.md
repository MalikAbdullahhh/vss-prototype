# Virtual Study Space: Virtual Study Room Online for Students (React Prototype)

Virtual Study Space is an online virtual study room platform for students, with video study rooms, chat, a Pomodoro focus timer, notes, file sharing and an AI study assistant in one web app. This repository is the clickable React + Vite frontend prototype.

**Live demo:** https://virtual-study-space.fluxwright.co (the login is simulated; just click "Log In")

![Virtual Study Space, an online virtual study room for students](https://virtual-study-space.fluxwright.co/og-image.png)

## Features

- Virtual study rooms with video, voice and text chat
- AI study assistant: explain concepts, summarize documents, generate quizzes, paraphrase text
- Pomodoro focus timer (25/5) and study planner
- Notes editor and file sharing for study groups
- AI-powered similarity check to avoid duplicate work across a team
- XP, streaks, leaderboard and achievements

## How it works

1. Open the [live demo](https://virtual-study-space.fluxwright.co) and click **Get Started Free** or **Log In**. Authentication is simulated with React context, so no credentials are needed.
2. From the dashboard, browse subject rooms and open one to see the room view (video grid, members and chat).
3. Use **Study Tools** for the 25/5 Pomodoro timer and study planner, **Notes** for the editor, **AI Assist** for the AI study assistant screens, and **Leaderboard** / **Achievements** for XP, streaks and badges.

The prototype contains the UI and front-end interactions only; data is mock data. The full platform (Node/Express API, MongoDB, Socket.IO realtime chat and LiveKit video) is developed in a separate private repository.

## Tech stack

- React 19 + Vite
- React Router DOM (client-side routing)
- Recharts (charts)
- lucide-react icons
- DM Sans + Playfair Display (Google Fonts)
- Hosted on Cloudflare Workers (static assets, SPA fallback)

## Getting started

```bash
git clone https://github.com/MalikAbdullahhh/vss-prototype.git
cd vss-prototype
npm install
npm run dev       # start the development server
npm run build     # production build in dist/
npx wrangler deploy   # deploy dist/ to Cloudflare Workers (wrangler.jsonc)
```

## Pages / Routes

| Route | Page |
|-------|------|
| `/` | Landing Page |
| `/login` | Login |
| `/signup` | Sign Up Step 1 |
| `/signup/step2` | Sign Up Step 2 |
| `/app` | Dashboard |
| `/app/profile` | User Profile |
| `/app/notes` | Notes Editor |
| `/app/ai` | AI Study Assistant |
| `/app/chat` | Chat / Rooms Chat |
| `/app/leaderboard` | Leaderboard |
| `/app/rooms` | Browse Rooms |
| `/app/rooms/:id` | Room Detail (Video + Chat) |
| `/app/study-tools` | Pomodoro + Planner + Notes |
| `/app/files` | Saved Files + Upload Modal |
| `/app/achievements` | Achievements & Badges |

## FAQ

**What is Virtual Study Space?**  
Virtual Study Space is an online virtual study room platform for university students. It brings group study rooms with video and chat, a Pomodoro timer, a study planner, notes, file sharing and an AI study assistant into one web app, so a study group does not have to juggle five different tools.

**How do online study rooms work here?**  
You create or join a room for a subject, then study together with video, voice and text chat. Inside the room everyone can share files and notes, and each member can run a 25-minute Pomodoro focus timer and track tasks in the study planner.

**What can the AI study assistant do?**  
The AI study assistant is designed to explain a concept, summarize a document, generate a quiz from a topic, paraphrase text and give study tips, so you can revise faster between group sessions.

**Is this a study-with-me / online focus room?**  
Yes. Rooms work like a study-with-me session: students keep each other accountable on camera while focusing in Pomodoro blocks, and XP, streaks, a leaderboard and achievements reward consistent study time.

**Is Virtual Study Space free? Do I need an account?**  
This site is a free, clickable frontend prototype. The login is simulated, so you can click "Log In" without real credentials and explore every screen. The full platform, with a real backend for accounts, live rooms and AI, is being built as the next stage of the project.

**Who built Virtual Study Space?**  
It is a BSCS Final Year Project at the University of Central Punjab (Spring 2026) by Abdullah Malik, Aima Ajmal and Malik M. Farhan, advised by Dr. Saira Andleeb Gillani. The prototype is built with React, Vite, React Router and Recharts and is hosted by Fluxwright.

---

**Team:** Abdullah Malik · Aima Ajmal · Malik M. Farhan  
**Advisor:** Dr. Saira Andleeb Gillani  
**BSCS FYP — University of Central Punjab | Spring 2026**

Built by [Abdullah Malik](https://abdullahmalik.work) · [Fluxwright](https://www.fluxwright.co)
