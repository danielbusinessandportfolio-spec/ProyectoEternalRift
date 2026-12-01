import "@/styles/MatchHistory/MatchHistory.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getMatchHistory } from "@/controllers/MatchHistory/MatchHistory";
import type { formattedMatch } from "@/controllers/MatchHistory/MatchHistory.types";
import { currentUser } from "@/controllers/userData";

export default function MatchHistoryScreen() {
    // ========================================
    // Navigation
    // ========================================
    const navigate = useNavigate();

    // ========================================
    // Current user
    // ========================================
    const username = currentUser?.username;

    // ========================================
    // State
    // ========================================
    const [matches, setMatches] = useState<formattedMatch[]>([]);

    // ========================================
    // Load match history
    // ========================================
    useEffect(() => {
        if (!username) return;

        const loadMatches = async () => {
            try {
                const data = await getMatchHistory(username);

                if (Array.isArray(data)) {
                    setMatches(data.slice(0, 10));
                } else {
                    setMatches([]);
                }
            } catch (error) {
                console.error("ERROR MATCH HISTORY:", error);
                setMatches([]);
            }
        };

        loadMatches();
    }, [username]);

    // ========================================
    // Navigation
    // ========================================
    const goToMenu = () => {
        navigate("/UserProfile");
    };

    // ========================================
    // Loading
    // ========================================
    if (matches.length === 0) {
        return (
            <div className="dashboard-match-list">
                <div
                    style={{
                        color: "white",
                        padding: 20,
                    }}
                >
                    Loading last matches...
                </div>
            </div>
        );
    }

    // ========================================
    // Render
    // ========================================
    return (
        <div className="dashboard-match-list">

            {/* ========================================
                Player
            ======================================== */}
            <div className="panel-A">
                {username}
            </div>

            {/* ========================================
                Match history
            ======================================== */}
            <div className="panel-B">

                {matches.map((match, index) => (
                    <div
                        className="match-card"
                        key={index}
                    >
                        <div>
                            {username}
                        </div>

                        <div>
                            {match.character}
                        </div>

                        <div>
                            {match.kills} / {match.assists} / {match.deaths}
                        </div>

                        <div>
                            {match.queueType}
                        </div>

                        <div>
                            {match.timeAgo}
                        </div>
                    </div>
                ))}

            </div>

            {/* ========================================
                Menu
            ======================================== */}
            <div className="panel-C">
                <div className="panel-menu">
                    <button
                        className="menu-button"
                        onClick={goToMenu}
                    >
                        Menu
                    </button>
                </div>
            </div>

        </div>
    );
}