export interface formattedMatch {
    id: number;

    result: "WIN" | "LOSS";

    queueType: string;
    timeAgo: string;

    character: string;

    kills: number;
    deaths: number;
    assists: number;
}

export interface PlayerStats {
    gamesPlayed: number;
    wins: number;
    losses: number;
    winrate: number;

    xpLevel: number;
    xpReward: number;
}