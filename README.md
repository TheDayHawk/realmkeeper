# REALMKEEPER – The World Needs You

> **"Your world is falling apart. Restore it, one chore at a time."**

REALMKEEPER is a gamified dark-fantasy chore RPG powered by **React**, **Tailwind CSS**, **Framer Motion**, **Node.js/Express**, and **Google Gemini Vision**. Players restore the corrupted kingdom of Aetheria by completing real-world chores and submitting before-and-after photographs for AI Guardian verification.

## Features
- **Immersive RPG Flow**: Story intro, 3 playable hero classes (Warrior, Mage, Ranger), interactive 5-region Kingdom Map, Guild Quest Board, Custom Quest creator, and Boss Battle against *The Procrastination Wraith*.
- **AI Guardian Verification**: Express backend evaluates before-and-after images with Google's Gemini Vision API (`@google/genai`), returning structured JSON scores, observed improvements, and strict completion status.
- **Honest Demo Mode**: When `GEMINI_API_KEY` is not set in `.env`, the backend runs in a clearly labelled deterministic Demo Verification Mode rather than pretending to be live AI.
- **Progression & Persistence**: LocalStorage persistence for XP, levels, Gold Coins, daily streak, region restoration percentages, achievements, and quest history, plus synthesized Web Audio sound effects with mute toggle.

## Setup & Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   npm install --prefix server
   npm install --prefix client
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` (or `server/.env`) and add your Gemini API key:
   ```env
   PORT=3001
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-3.8-flash
   ```
   *(If `GEMINI_API_KEY` is left blank, the server runs in clearly labelled Demo Verification Mode.)*

3. **Run both frontend and backend**:
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:3001`
