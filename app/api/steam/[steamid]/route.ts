import { NextResponse } from "next/server";
import {
  getPlayerSummary,
  getCS2Stats,
  resolveSteamInput,
} from "@/lib/steam";

export async function GET(
  _req: Request,
  { params }: { params: { steamid: string } }
) {
  const apiKey = process.env.STEAM_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "STEAM_API_KEY not configured" },
      { status: 500 }
    );
  }

  const rawInput = decodeURIComponent(params.steamid);
  const steamid = await resolveSteamInput(rawInput, apiKey);

  if (!steamid) {
    return NextResponse.json(
      { error: "Could not resolve Steam ID. Check the URL or ID and ensure the profile is public." },
      { status: 404 }
    );
  }

  const [profile, stats] = await Promise.all([
    getPlayerSummary(steamid, apiKey),
    getCS2Stats(steamid, apiKey),
  ]);

  if (!profile) {
    return NextResponse.json({ error: "Steam profile not found." }, { status: 404 });
  }

  if (profile.communityvisibilitystate !== 3) {
    return NextResponse.json(
      {
        error:
          "This Steam profile is private. To use this app, go to Steam → Edit Profile → Privacy Settings → set Game Details to Public.",
        profile,
      },
      { status: 403 }
    );
  }

  return NextResponse.json({ profile, stats });
}
