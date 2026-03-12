const FACEIT_API_BASE = "https://open.faceit.com/data/v4";

export interface FaceitPlayer {
  player_id: string;
  nickname: string;
  avatar: string;
  country: string;
  games: {
    cs2?: {
      faceit_elo: number;
      skill_level: number;
      game_player_name: string;
    };
  };
  lifetime?: {
    "Current Win Streak": string;
    "Longest Win Streak": string;
    Matches: string;
    "Win Rate %": string;
    "Average K/D Ratio": string;
    "Average Headshots %": string;
  };
}

export async function getFaceitPlayerBySteamId(
  steamid: string,
  apiKey: string
): Promise<FaceitPlayer | null> {
  const url = `${FACEIT_API_BASE}/players?game=cs2&game_player_id=${steamid}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data as FaceitPlayer;
}

export async function getFaceitPlayerStats(
  playerId: string,
  apiKey: string
): Promise<FaceitPlayer["lifetime"] | null> {
  const url = `${FACEIT_API_BASE}/players/${playerId}/stats/cs2`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.lifetime ?? null;
}
