export interface MatchResultData {
    result: "Victory" | "Defeat";
    expGained: number;

    character: string;

    level: number;
    rank: string;

    duration: string;

    kills: number;
    deaths: number;
    assists: number;

    damageDealt: number;
    goldEarned: number;

    players: {
        name: string;
        level: number;
        kills: number;
        deaths: number;
        assists: number;
    }[];
}