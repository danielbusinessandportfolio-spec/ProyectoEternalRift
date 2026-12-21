import { useEffect, useState } from "react";

import "@/styles/Ranking/RankingURL.css";
import "@/styles/Ranking/Ranking.grid_column-a.css";
import "@/styles/Ranking/Ranking.grid_column-b.css";

import { getPlayerStats } from "@/controllers/PlayerStats/hooks/usePlayerRewards";

type Player = {
    position: number;
    username: string;
    level: number;
    wins: number;
};

const API_BASE_URL =
    "https://coral-pigeon-832377.hostingersite.com/api/app.php";

export default function RankingURL() {
    const [players, setPlayers] = useState<Player[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchRanking = async () => {
            try {
                setLoading(true);
                setError(null);

                const res = await fetch(
                    `${API_BASE_URL}?endpoint=rank&action=top`
                );

                if (!res.ok) {
                    throw new Error("Error al obtener el ranking");
                }

                const data = await res.json();

                if (data.status !== "ok") {
                    throw new Error(data.message || "Error en la API");
                }
const ranking = await Promise.all(
    (data.ranking || []).map(async (p: any) => {
        const stats = await getPlayerStats(
            Number(p.xpLevel ?? 0),
            Number(p.xpReward ?? 0)
        );

        return {
            position: p.position,
            username: p.username,
            level: stats.level,
            wins: p.wins,
        };
    })
);

                setPlayers(ranking);
            } catch (err: unknown) {
                const message = err instanceof Error ? err.message : "";
                setError(message === "Failed to fetch" ? "No se pudo conectar al ranking." : message || "No se pudo cargar el ranking.");
            } finally {
                setLoading(false);
            }
        };

        fetchRanking();
    }, []);

    return (
        <main className="dashboard-ranking" aria-busy={loading}>
            <div className="ranking-grid">
                <section className="ranking-grid_column-a">
                    <div className="ranking-title">
                        Ranking de Jugadores
                    </div>

                    <div className="ranking-subtitle">
                        Consulta la clasificación de los mejores jugadores y
                        descubre quién domina la temporada.
                    </div>
                </section>

                <section className="ranking-grid__column-b">
                    <div className="ranking-table">
                        <div className="ranking-table__header">
                            <span>Rank</span>
                            <span>Jugador</span>
                            <span>Nivel</span>
                            <span>Victorias</span>
                        </div>

                        <div className="ranking-table__body">
                            {loading && (
                                <div className="ranking-loading">
                                    Cargando ranking...
                                </div>
                            )}

                            {error && (
                                <div className="ranking-error">
                                    {error}
                                </div>
                            )}

                            {!loading &&
                                !error &&
                                players.map((player) => (
                                    <div
                                        key={player.position}
                                        className="ranking-table__row"
                                    >
                                        <span>{player.position}</span>
                                        <span>{player.username}</span>
                                        <span>{player.level}</span>
                                        <span>{player.wins}</span>
                                    </div>
                                ))}
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}