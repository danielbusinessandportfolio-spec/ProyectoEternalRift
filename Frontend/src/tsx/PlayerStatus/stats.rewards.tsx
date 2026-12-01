import { useCallback, useEffect } from "react";

import { currentUser, getCurrentUser } from "@/controllers/userData";
import { getPlayerStatsApi } from "@/controllers/PlayerStats/hooks/getPlayerStatsApi";

import PlayerRewards from "./components/PlayerRewards";
import PlayerStatsPanel from "./components/PlayerStatsPanel";

export default function OptionA() {

    // =============================
    // LOAD PLAYER STATS
    // =============================
    const loadStats = useCallback(async () => {
        const user = getCurrentUser();
        const username = user.username;

        if (!username) {
            console.log("[OptionA] No username available");
            return;
        }

        try {
            const stats = await getPlayerStatsApi(username);

            Object.assign(currentUser, stats);

            // ⚠️ Si tienes otros componentes que dependen de esto,
            // puedes dejar este evento, pero NO lo escuches en este mismo componente
            window.dispatchEvent(new Event("userUpdated"));

        } catch (error) {
            console.error("Failed to load player stats:", error);
        }
    }, []);

    // =============================
    // LIFECYCLE
    // =============================
    useEffect(() => {
        loadStats();
    }, [loadStats]);

    return (
        <div className="playerStatus-Option_A">
            <PlayerRewards />
            <PlayerStatsPanel />
        </div>
    );
}