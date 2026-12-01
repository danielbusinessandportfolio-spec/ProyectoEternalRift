import { currentUser } from "@/controllers/userData.ts";
import {
    saveMatch,
    updatePlayerStats,
} from "./match.repository.ts";

/* =========================================================
   ACCEPT MATCH
========================================================= */
export async function acceptMatch(navigate: any) {
    const matchId = Date.now();

    const result: "WIN" | "LOSS" =
        Math.random() >= 0.5 ? "WIN" : "LOSS";

    const safeUsername = currentUser?.username?.trim();

    if (!safeUsername) {
        throw new Error("username missing (frontend)");
    }

    const expGained = result === "WIN" ? 75 : 50;

    // =====================================================
    // GENERATE KDA
    // =====================================================
    const kills = Math.floor(Math.random() * 21);
    const deaths = Math.floor(Math.random() * 11);
    const assists = Math.floor(Math.random() * 16);

    try {
        // =============================
        // SAVE MATCH
        // =============================
        const matchResponse = await saveMatch({
            username: safeUsername,
            matchId,
            result,
            character: currentUser?.character || "Arcanist_X",
            kills,
            deaths,
            assists,
        });

        // =============================
        // UPDATE PLAYER STATS
        // =============================
        const statsResponse = await updatePlayerStats({
            username: safeUsername,
            result,
            expGained,
        });

        const stats = statsResponse.data ?? statsResponse;

        // =============================
        // SYNC LOCAL USER
        // =============================
        currentUser.gamesPlayed = stats.gamesPlayed ?? currentUser.gamesPlayed;
        currentUser.wins = stats.wins ?? currentUser.wins;
        currentUser.losses = stats.losses ?? currentUser.losses;

        currentUser.xpLevel = stats.xpLevel ?? currentUser.xpLevel;
        currentUser.xpReward = stats.xpReward ?? currentUser.xpReward;

        // =============================
        // NOTIFY UI
        // =============================
        window.dispatchEvent(new Event("userUpdated"));

        // =============================
        // NAVIGATE
        // =============================
        navigate("/MatchResult", {
            replace: true,
            state: {
                match: {
                    id: matchId,
                    result,
                    expGained,

                    character:
                        matchResponse.character ??
                        currentUser.character ??
                        "Arcanist_X",

                    kills,
                    deaths,
                    assists,

                    players: [],
                },
            },
        });

        return true;

    } catch (err) {
        console.error("MATCH ERROR", err);
        throw err;
    }
}