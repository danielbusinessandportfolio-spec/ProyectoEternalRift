import { useEffect, useState } from "react";

import rewardImage from "/UserPerfil/rewardImage.png";

import { currentUser } from "@/controllers/userData";
import { getPlayerStats } from "@/controllers/PlayerStats/hooks/usePlayerRewards";
import { getPlayerStatsApi } from "@/controllers/PlayerStats/hooks/getPlayerStatsApi";

export default function PlayerRewards() {

    // =========================================================
    // API STATE (RAW DATA FROM BACKEND)
    // =========================================================
    const [apiStats, setApiStats] = useState({
        xpLevel: 0,
        xpReward: 0,
    });

    // =========================================================
    // DERIVED STATE (CALCULATED VALUES)
    // =========================================================
    const [stats, setStats] = useState({
        rewardLevel: 0,
        nextRewardXp: 0,
        progressReward: 0,
    });

    // =========================================================
    // FETCH PLAYER DATA FROM API
    // =========================================================
    useEffect(() => {
        let isMounted = true;

        const fetchPlayerStats = async () => {
            try {
                const username = currentUser?.username;

                if (!username) {
                    throw new Error("Username not found");
                }

                const data = await getPlayerStatsApi(username) as any;

                if (!data || !isMounted) return;

                setApiStats({
                    xpLevel: Number(data.xpLevel ?? data.xp_level ?? 1),
                    xpReward: Number(data.xpReward ?? data.xp_reward ?? 0),
                });

            } catch (err) {
                console.error("Error loading player stats:", err);
            }
        };

        fetchPlayerStats();

        return () => {
            isMounted = false;
        };
    }, []);

    // =========================================================
    // COMPUTE DERIVED REWARD STATS
    // =========================================================
    useEffect(() => {
        let cancelled = false;

        const computeStats = async () => {
            try {
                const result = await getPlayerStats(
                    apiStats.xpLevel,
                    apiStats.xpReward
                );

                if (cancelled) return;

                setStats({
                    rewardLevel: result?.rewardLevel ?? 0,
                    nextRewardXp: result?.nextRewardXp ?? 0,
                    progressReward: result?.progressReward ?? 0,
                });

            } catch (err) {
                console.error("Error computing reward stats:", err);
            }
        };

        computeStats();

        return () => {
            cancelled = true;
        };
    }, [apiStats.xpLevel, apiStats.xpReward]);

    // =========================================================
    // SAFE VALUES FOR UI
    // =========================================================
    const xpReward = apiStats.xpReward;
    const rewardLevel = stats.rewardLevel;
    const nextRewardXp = stats.nextRewardXp;
    const progressReward = stats.progressReward;

    // =========================================================
    // RENDER
    // =========================================================
    return (
        <div className="rewards-container">

            <img
                src={rewardImage}
                alt="Reward"
                className="rewards-image"
            />

            <div className="rewards-info">

                <div className="rewards-info-text_A">
                    Nivel {rewardLevel}
                </div>

                <div className="rewards-info-ico">
                    <div
                        className="rewards-info-icoSlider"
                        style={{ width: `${progressReward}%` }}
                    />
                </div>

                <div className="rewards-info-text_B">
                    XP: {xpReward} / {nextRewardXp}
                </div>

            </div>

            <div className="rewards-icon">
                {rewardLevel}
            </div>

        </div>
    );
}