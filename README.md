## Lumina — Instagram-Inspired Social Experience

Lumina is a polished Instagram clone built with Next.js 16, React 19, and Tailwind CSS v4. It focuses on a premium browsing experience with responsive layouts, story interactions, creator profiles, and conversational messaging UIs.

### ✨ Highlights
- Immersive feed with stories, multi-image posts, social actions, and live gradients
- Explore, Reels, Activity, and Messaging spaces with bespoke visual treatments
- Creator profile pages with highlights, grid galleries, and rich analytics cards
- Responsive shell featuring desktop sidebar + mobile navigation with glassmorphism styling

### 🛠️ Tech Stack
- **Next.js 16 (App Router)** with server components and static params
- **React 19** client islands for interactivity (likes, saves, messaging state)
- **Tailwind CSS v4** with custom theming and modern radial backgrounds
- **Lucide Icons** for lightweight UI imagery

### 🚀 Local Development
Install dependencies and start the dev server:
```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore the experience.

### 📦 Available Scripts
- `npm run dev` – start the Next.js dev server
- `npm run build` – create a production build
- `npm start` – serve the production build
- `npm run lint` – run ESLint across the project

### 📁 Key Structure
```
src/
  app/
    page.tsx                # Feed + stories
    explore/page.tsx        # Explore grid
    reels/page.tsx          # Reels hub
    messages/page.tsx       # Inbox + chat
    profile/[username]/     # Creator profile
  components/               # Shared UI building blocks
  data/mock-data.ts         # Sample content + profiles
```

This project is optimized for deployment on Vercel (see `vercel deploy --help`). Enjoy building on top of Lumina!
