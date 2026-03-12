const STEAM_API_BASE = "https://api.steampowered.com";
const CS2_APP_ID = 730;

export interface SteamProfile {
  steamid: string;
  personaname: string;
  avatarfull: string;
  profileurl: string;
  communityvisibilitystate: number; // 3 = public
}

export interface CS2Stats {
  kills: number;
  deaths: number;
  headshots: number;
  wins: number;
  roundsPlayed: number;
  shotsTotal: number;
  shotsHit: number;
  timePlayed: number;
  mvpCount: number;
  weaponStats: WeaponStat[];
  mapStats: MapStat[];
}

export interface WeaponStat {
  weapon: string;
  kills: number;
  headshots: number;
  accuracy: number;
}

export interface MapStat {
  map: string;
  wins: number;
  rounds: number;
}

/** Resolve a custom vanity URL (e.g. "username") to a 64-bit SteamID */
export async function resolveVanityUrl(
  vanity: string,
  apiKey: string
): Promise<string | null> {
  const url = `${STEAM_API_BASE}/ISteamUser/ResolveVanityURL/v1/?key=${apiKey}&vanityurl=${encodeURIComponent(vanity)}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.response?.success === 1) return data.response.steamid;
  return null;
}

/** Get Steam profile summary */
export async function getPlayerSummary(
  steamid: string,
  apiKey: string
): Promise<SteamProfile | null> {
  const url = `${STEAM_API_BASE}/ISteamUser/GetPlayerSummaries/v2/?key=${apiKey}&steamids=${steamid}`;
  const res = await fetch(url);
  const data = await res.json();
  const players = data.response?.players;
  if (!players || players.length === 0) return null;
  return players[0] as SteamProfile;
}

/** Parse raw CS2 stats from Steam API into our structured format */
export function parseCS2Stats(rawStats: { name: string; value: number }[]): CS2Stats {
  const get = (name: string) =>
    rawStats.find((s) => s.name === name)?.value ?? 0;

  // Weapon names available in CS2 Steam stats
  const weapons = [
    "ak47", "m4a1", "awp", "deagle", "hkp2000", "p250", "aug",
    "sg556", "famas", "galilar", "mac10", "mp9", "ump45", "bizon",
    "p90", "negev", "m249", "nova", "xm1014", "sawedoff", "mag7",
    "tec9", "cz75a", "fiveseven", "elite", "g3sg1", "scar20", "ssg08",
  ];

  const weaponStats: WeaponStat[] = weapons
    .map((w) => {
      const kills = get(`total_kills_${w}`);
      const shots = get(`total_shots_${w}`);
      const hits = get(`total_hits_${w}`);
      const hs = get(`total_kills_headshot_${w}`);
      return {
        weapon: w,
        kills,
        headshots: hs,
        accuracy: shots > 0 ? Math.round((hits / shots) * 100) : 0,
      };
    })
    .filter((w) => w.kills > 0)
    .sort((a, b) => b.kills - a.kills);

  const maps = [
    "de_dust2", "de_mirage", "de_inferno", "de_nuke",
    "de_overpass", "de_vertigo", "de_ancient", "de_anubis",
  ];

  const mapStats: MapStat[] = maps
    .map((m) => {
      const wins = get(`total_wins_map_${m}`);
      const rounds = get(`total_rounds_map_${m}`);
      return { map: m.replace("de_", ""), wins, rounds };
    })
    .filter((m) => m.rounds > 0);

  return {
    kills: get("total_kills"),
    deaths: get("total_deaths"),
    headshots: get("total_kills_headshot"),
    wins: get("total_wins"),
    roundsPlayed: get("total_rounds_played"),
    shotsTotal: get("total_shots_fired"),
    shotsHit: get("total_shots_hit"),
    timePlayed: get("total_time_played"),
    mvpCount: get("total_mvps"),
    weaponStats,
    mapStats,
  };
}

/** Fetch raw CS2 stats for a SteamID */
export async function getCS2Stats(
  steamid: string,
  apiKey: string
): Promise<CS2Stats | null> {
  const url = `${STEAM_API_BASE}/ISteamUserStats/GetUserStatsForGame/v2/?appid=${CS2_APP_ID}&key=${apiKey}&steamid=${steamid}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  const rawStats = data.playerstats?.stats;
  if (!rawStats) return null;
  return parseCS2Stats(rawStats);
}

/** Parse a Steam profile URL or raw ID into a 64-bit SteamID */
export async function resolveSteamInput(
  input: string,
  apiKey: string
): Promise<string | null> {
  const cleaned = input.trim().replace(/\/$/, "");

  // Already a 64-bit SteamID
  if (/^\d{17}$/.test(cleaned)) return cleaned;

  // steamcommunity.com/profiles/76561198...
  const profileMatch = cleaned.match(/profiles\/(\d{17})/);
  if (profileMatch) return profileMatch[1];

  // steamcommunity.com/id/vanityname
  const vanityMatch = cleaned.match(/\/id\/([^/]+)/);
  if (vanityMatch) return resolveVanityUrl(vanityMatch[1], apiKey);

  // Plain vanity name
  return resolveVanityUrl(cleaned, apiKey);
}
