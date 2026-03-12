# CS2 Performance Analyzer

A Next.js web app that fetches your Counter-Strike 2 stats from Steam and visualizes them with charts and actionable improvement tips.

## Features

- **Player lookup** by Steam ID, vanity URL, or steamcommunity.com profile URL
- **Stats overview**: K/D ratio, headshot %, win rate, accuracy, total kills, MVPs, hours played
- **Weapon chart**: Top 10 weapons by kills (bar chart)
- **Map radar**: Win rate across all competitive maps
- **Kill breakdown**: Headshot vs body kill pie chart
- **Improvement insights**: Rule-based tips based on your stats
- **FACEIT integration**: Displays FACEIT level and ELO if available
- **Recent searches**: Saved to localStorage

## Setup

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Copy the example env file and add your API keys:
   ```bash
   cp .env.local.example .env.local
   ```

   - **Steam API Key**: Get one free at https://steamcommunity.com/dev/apikey
   - **FACEIT API Key** (optional): Get one at https://developers.faceit.com

3. Make sure your Steam profile is set to **Public** (Steam → Edit Profile → Privacy Settings → Game Details → Public).

4. Run the dev server:
   ```bash
   npm run dev
   ```

5. Open http://localhost:3000 and enter your Steam ID or profile URL.

## Tech Stack

- **Next.js 14** (App Router)
- **TailwindCSS** — dark theme styled for CS2
- **Recharts** — bar, radar, and pie charts
- **TanStack Query** — data fetching and caching
- **Steam Web API** — player profiles and lifetime stats
- **FACEIT Open API** — optional FACEIT stats

## Data Sources

| Source | Data |
|--------|------|
| Steam Web API | Lifetime kills, deaths, headshots, wins, weapon stats, map stats |
| FACEIT Open API | FACEIT level, ELO, match stats |
