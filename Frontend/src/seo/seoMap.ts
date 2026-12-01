export type SEOData = {
    title: string
    description: string
}

export const SEO_MAP: Record<string, SEOData> = {
    "/": {
        title: "QueueNet - Inicio",
        description: "Matchmaking competitivo y ranking de jugadores"
    },
    "/login": {
        title: "Login - QueueNet",
        description: "Accede a tu cuenta para jugar partidas"
    },
    "/ranking": {
        title: "Ranking - QueueNet",
        description: "Ranking de jugadores competitivos"
    },
    "/matches": {
        title: "Partidas - QueueNet",
        description: "Encuentra partidas online rapidamente"
    }
}

export const DEFAULT_SEO: SEOData = {
    title: "QueueNet",
    description: "Plataforma de matchmaking"
}