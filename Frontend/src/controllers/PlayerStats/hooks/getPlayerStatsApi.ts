import type { PlayerStatsData } from "@/controllers/PlayerStatus/playerStatus.constants";

const API_BASE_URL = import.meta.env.VITE_API_URL;

// =====================================================
// GET PLAYER STATS (PRODUCTION SAFE + DEBUG)
// =====================================================

export async function getPlayerStatsApi(
    username: string
): Promise<PlayerStatsData> {

    if (!username?.trim()) {
        throw new Error("[GET STATS] Missing username");
    }

    const url = `${API_BASE_URL}?endpoint=getstats&username=${encodeURIComponent(username)}`;

    console.log("====================================");
    console.log("[GET STATS] START REQUEST");
    console.log("[GET STATS] Username:", username);
    console.log("[GET STATS] URL:", url);
    console.log("====================================");

    let res: Response;

    try {
        res = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });
    } catch (networkError) {
        console.error("[GET STATS] NETWORK ERROR:", networkError);
        throw new Error("Network error while fetching player stats");
    }

    console.log("[GET STATS] HTTP STATUS:", res.status);
    console.log("[GET STATS] OK:", res.ok);

    const text = await res.text();

    console.log("====================================");
    console.log("[GET STATS] RAW RESPONSE TEXT:");
    console.log(text);
    console.log("====================================");

    let json: any;

    try {
        json = JSON.parse(text);
    } catch (err) {
        console.error("[GET STATS] JSON PARSE ERROR");
        console.error("[GET STATS] Invalid response:", text);
        throw new Error("Invalid JSON response from API");
    }

    console.log("====================================");
    console.log("[GET STATS] PARSED JSON:");
    console.log(json);
    console.log("====================================");

    if (!res.ok) {
        console.error("[GET STATS] HTTP ERROR RESPONSE:", json);
        throw new Error(`HTTP ${res.status}`);
    }

    if (!json || json.status !== "ok") {
        console.error("[GET STATS] API ERROR RESPONSE:", json);
        throw new Error(json?.message ?? "Failed to load player stats");
    }

    const data = json.data;

    console.log("====================================");
    console.log("[GET STATS] DATA OBJECT:");
    console.log(data);
    console.log("====================================");

    // =====================================================
    // NORMALIZACIÓN ROBUSTA (FIX REAL DEL PROBLEMA)
    // =====================================================

    const result: PlayerStatsData = {
        gamesPlayed: Number(data?.gamesPlayed ?? 0),
        wins: Number(data?.wins ?? 0),
        losses: Number(data?.losses ?? 0),
        winrate: Number(data?.winrate ?? 0),

        // XP LEVEL (puede venir en distintos formatos)
        xpLevel: Number(
            data?.xpLevel ??
            data?.xp_level ??
            data?.level ??
            1
        ),

        // XP REWARD / EXPERIENCE
        xpReward: Number(
            data?.xpReward ??
            data?.xp_reward ??
            data?.xp ??
            0
        ),
    };

    console.log("====================================");
    console.log("[GET STATS] FINAL NORMALIZED RESULT:");
    console.log(result);
    console.log("====================================");

    return result;
}