import "../styles/MatchResult/Result.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMatchHistory } from "@/controllers/MatchHistory/MatchHistory";
import type { formattedMatch } from "@/controllers/MatchHistory/MatchHistory.types";
import { currentUser } from "@/controllers/userData";

export default function MatchResultScreen() {
    const navigate = useNavigate();

    const [match, setMatch] = useState<formattedMatch | null>(null);

    const username = currentUser?.username;

    console.log("USERNAME:", username);

    useEffect(() => {
        if (!username) return;

        const load = async () => {
            try {
                const data = await getMatchHistory(username);

                console.log("MATCH HISTORY RESPONSE:", data);

                const latest = Array.isArray(data) ? data[0] : null;

                setMatch(latest);
            } catch (err) {
                console.error("ERROR MATCH HISTORY:", err);
                setMatch(null);
            }
        };

        load();
    }, [username]);

    const goToMenu = () => navigate("/UserProfile");

    if (!match) {
        return (
                <div className="dashboard-result">
                    <div style={{ color: "white", padding: 20 }}>
                        Loading last match...
                    </div>
                </div>
        );
    }

    return (
            <div className="dashboard-result">
                
                <div className="panel-A">
                    {match.result}
                </div>

                <div className="panel-B">
                    <div className="team-table">
                        <div>{currentUser.username}</div>
                        <div>{match.character}</div>
                        <div>{match.kills} / {match.assists} / {match.deaths}</div>
                        <div>{match.queueType}</div>
                    </div>
                </div>

                <div className="panel-C"></div>

                <div className="panel-D">
                    <div className="panel-menu">
                        <button className="menu-button" onClick={goToMenu}>
                            Menu
                        </button>
                    </div>
                </div>
                
            </div>
    );
}