import { useEffect, useMemo, useState } from "react";

import {
    currentUser,
    subscribeToUserUpdates,
} from "@/controllers/userData";

import {
    PlayerStatLabel,
    type PlayerStatLabelType,
} from "@/controllers/PlayerStatus/playerStatus.constants";

import GamesPlayedIcon from "/Stats/stat_games_played.png";
import WinrateIcon from "/Stats/winrate_games_played.png";
import WinsIcon from "/Stats/win_games_played.png";

export default function PlayerStatsPanel() {

    // =========================================================
    // RE-RENDER WHEN USER CHANGES
    // =========================================================
    const [, forceUpdate] = useState(0);

    useEffect(() => {
        return subscribeToUserUpdates(() => {
            forceUpdate(value => value + 1);
        });
    }, []);

    // =========================================================
    // SAFE DATA EXTRACTION
    // =========================================================
    const gamesPlayed = Number(currentUser.gamesPlayed ?? 0);
    const wins = Number(currentUser.wins ?? 0);

    const winrate = useMemo(() => {
        if (gamesPlayed <= 0) return 0;
        return Math.round((wins / gamesPlayed) * 100);
    }, [wins, gamesPlayed]);

    // =========================================================
    // STATS CONFIG
    // =========================================================
    const formattedStats: {
        label: PlayerStatLabelType;
        value: number;
    }[] = useMemo(() => [
        {
            label: PlayerStatLabel.GAMES_PLAYED,
            value: gamesPlayed,
        },
        {
            label: PlayerStatLabel.WINRATE,
            value: winrate,
        },
        {
            label: PlayerStatLabel.WINS,
            value: wins,
        },
    ], [gamesPlayed, wins, winrate]);

    // =========================================================
    // ICON MAP
    // =========================================================
    const statImages: Record<PlayerStatLabelType, string> = {
        [PlayerStatLabel.GAMES_PLAYED]: GamesPlayedIcon,
        [PlayerStatLabel.WINRATE]: WinrateIcon,
        [PlayerStatLabel.WINS]: WinsIcon,
        [PlayerStatLabel.XP_LEVEL]: "",
        [PlayerStatLabel.XP_REWARD]: "",
    };

    // =========================================================
    // RENDER
    // =========================================================
    return (
        <div className="playerStatsPanel">
            {formattedStats.map((stat) => (
                <div key={stat.label} className="statCard">

                    <div className="statCard-Image">
                        <img
                            src={statImages[stat.label]}
                            alt={stat.label}
                        />
                    </div>

                    <div className="statCard-Statistics">
                        {stat.label === PlayerStatLabel.WINRATE
                            ? `${stat.value}%`
                            : stat.value}
                    </div>

                    <div className="statCard-Text">
                        {stat.label}
                    </div>

                </div>
            ))}
        </div>
    );
}