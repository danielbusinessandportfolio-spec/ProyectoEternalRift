import { useEffect, useState } from "react";

import ironImg from "../../../assets/rank/iron-rank-icon.png";
import silverImg from "../../../assets/rank/silver-rank-icon.png";
import goldImg from "../../../assets/rank/gold-rank-icon.png";
import diamondImg from "../../../assets/rank/diamond-rank-icon.png";

import Character01 from "/Characters/Character_01.png";

import { getPlayerStats } from "@/controllers/PlayerStats/hooks/usePlayerRewards";
import { getPlayerStatsApi } from "@/controllers/PlayerStats/hooks/getPlayerStatsApi";

import "../../../styles/userProfile/UserProfile.css";

type User = {
    username: string;
    xpLevel?: number;
    xpReward?: number;
    rank?: string;
};

type PlayerProfileProps = {
    user: User;
};

const rankImages: Record<string, string> = {
    Iron: ironImg,
    Silver: silverImg,
    Gold: goldImg,
    Diamond: diamondImg,
};

function calculateRank(level: number): string {
    if (level >= 20) return "Diamond";
    if (level >= 10) return "Gold";
    if (level >= 5) return "Silver";
    return "Iron";
}

export default function PlayerProfile({ user }: PlayerProfileProps) {

    // =========================
    // API STATS NORMALIZED
    // =========================
    const [apiStats, setApiStats] = useState<{
        xpLevel: number;
        xpReward: number;
    } | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // =========================
    // COMPUTED STATS
    // =========================
    const [stats, setStats] = useState({
        level: 0,
        nextLevelXp: 0,
        progressLevel: 0,
    });

    // =========================
    // LOAD API STATS
    // =========================
    useEffect(() => {
        const load = async () => {
            try {
                setLoading(true);
                setError(null);

                console.log("[PROFILE] loading stats for:", user.username);

                const data = await getPlayerStatsApi(user.username);

                console.log("[PROFILE] raw api response:", data);

                // 🔥 FIX CLAVE: normalización (xpLevel puede venir mal o null)
                const normalized = {
                    xpLevel: Number(
                        (data as any)?.xpLevel ??
                        (data as any)?.xp_level ??
                        1
                    ),
                    xpReward: Number(
                        (data as any)?.xpReward ??
                        (data as any)?.xp_reward ??
                        0
                    ),
                };

                console.log("[PROFILE] normalized apiStats:", normalized);

                setApiStats(normalized);

            } catch (err: any) {
                console.error("[PROFILE] error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        load();
    }, [user.username]);

    // =========================
    // COMPUTE XP PROGRESS
    // =========================
    useEffect(() => {
        const compute = async () => {
            if (!apiStats) return;

            console.log("[PROFILE] computing XP...");

            const result = await getPlayerStats(
                apiStats.xpLevel,
                apiStats.xpReward
            );

            console.log("[PROFILE] computed stats:", result);

            setStats({
                level: result.level,
                nextLevelXp: result.nextLevelXp,
                progressLevel: result.progressLevel,
            });
        };

        compute();
    }, [apiStats]);

    const { level, nextLevelXp, progressLevel } = stats;

    const rank = user.rank ?? calculateRank(level);
    const rankImage = rankImages[rank] ?? ironImg;

    // =========================
    // UI STATES
    // =========================
    if (loading) return <div>Cargando stats...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="player-profile">

            <div className="left">
                <img className="playerProfilePicture" src={Character01} />
            </div>

            <div className="center">

                <div>{user.username}</div>

                <div>Level {level}</div>

                <div className="xp-bar">
                    <div
                        className="xp-fill"
                        style={{ width: `${progressLevel}%` }}
                    />
                </div>

                <div className="xp-label">
                    XP: {apiStats?.xpLevel?? 0} / {nextLevelXp}
                </div>

            </div>

            <div className="right">

                <div
                    style={{
                        backgroundImage: `url(${rankImage})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />

                <div>{rank}</div>

            </div>

        </div>
    );
}