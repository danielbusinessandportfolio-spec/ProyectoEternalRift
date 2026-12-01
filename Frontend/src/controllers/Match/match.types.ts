// match.types.ts

export interface MatchPlayer {
    name: string;
    level: number;
    kills: number;
    deaths: number;
    assists: number;
}

export interface MatchResult {
    id: number;
    result: string;
    expGained: number;

    character?: string;

    gamesPlayed?: number;
    wins?: number;
    losses?: number;
    xpLevel?: number;
    xpReward?: number;

    players?: MatchPlayer[];
}