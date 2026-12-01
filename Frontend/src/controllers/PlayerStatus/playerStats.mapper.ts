// playerStats.mapper.ts

import type { PlayerStatsData } from "./playerStatus.constants";
import {
    PlayerStatLabel,
    type PlayerStat,
} from "./playerStatus.constants";

export function mapPlayerStats(data: PlayerStatsData): PlayerStat[] {

    return [
        {
            label: PlayerStatLabel.GAMES_PLAYED,
            value: data.gamesPlayed,
        },
        {
            label: PlayerStatLabel.WINRATE,
            value: data.winrate,
        },
        {
            label: PlayerStatLabel.WINS,
            value: data.wins,
        },
        {
            label: PlayerStatLabel.XP_LEVEL,
            value: data.xpLevel,
        },
        {
            label: PlayerStatLabel.XP_REWARD,
            value: data.xpReward,
        },
    ];
}