import { NextResponse } from "next/server";
import { getFaceitPlayerBySteamId, getFaceitPlayerStats } from "@/lib/faceit";

export async function GET(
  _req: Request,
  { params }: { params: { steamid: string } }
) {
  const apiKey = process.env.FACEIT_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ faceit: null });
  }

  const steamid = decodeURIComponent(params.steamid);
  const player = await getFaceitPlayerBySteamId(steamid, apiKey);

  if (!player) {
    return NextResponse.json({ faceit: null });
  }

  const lifetime = await getFaceitPlayerStats(player.player_id, apiKey);

  return NextResponse.json({
    faceit: {
      nickname: player.nickname,
      avatar: player.avatar,
      elo: player.games.cs2?.faceit_elo ?? null,
      level: player.games.cs2?.skill_level ?? null,
      lifetime,
    },
  });
}
