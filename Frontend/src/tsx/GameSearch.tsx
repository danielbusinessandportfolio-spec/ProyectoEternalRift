import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/GameSearch/MatchFound.css";

import { currentUser } from "../controllers/userData.ts";

import {
    startQueueTimer,
    stopQueueTimer,
    formatQueueTime
} from "../controllers/Match/queue.timer.ts";

import { acceptMatch } from "../controllers/Match/match.service.ts";

export default function GameSearch() {

    const navigate = useNavigate();

    // -----------------------
    // STATE
    // -----------------------
    const [queueTime, setQueueTime] = useState<number>(0);
    const [isSearching, setIsSearching] = useState<boolean>(false);
    const [showMatchPanel, setShowMatchPanel] = useState<boolean>(false);
    const [selectedRole, setSelectedRole] = useState<number>(0);

    return (
        <div className="dashboard-queuePanel">

            <div className="inQueue-text_A">ESPERA DE PARTIDA</div>
            <div className="inQueue-text_B">CLASIFICATORIA SOLO/DUO</div>

            {/* TIMER */}
            <div className="inQueue-image">
                <div className="inQueue-timeContainer">

                    <div className="inQueue-time">
                        {formatQueueTime(queueTime)}
                    </div>

                    <div className="inQueue-timeText_A">
                        {isSearching ? "Buscando partida" : "Esperando inicio"}
                    </div>

                </div>
            </div>

            {/* ROLES */}
            <div className="inQueue-rol">

                {[0, 1, 2, 3, 4].map((role) => (
                    <button
                        key={role}
                        className={
                            selectedRole === role
                                ? "inQueue-roleCard selectedRole"
                                : "inQueue-roleCard"
                        }
                        onClick={() => setSelectedRole(role)}
                    />
                ))}

            </div>

            {/* QUEUE BUTTON */}
            <div
                className="inqueue-actions"
                onClick={() => {

                    if (isSearching) {
                        stopQueueTimer(
                            setQueueTime,
                            setIsSearching,
                            setShowMatchPanel
                        );
                    } else {
                        startQueueTimer(
                            setQueueTime,
                            setIsSearching,
                            setShowMatchPanel
                        );
                    }
                }}
            >
                {isSearching ? "CANCELAR BUSQUEDA" : "BUSCAR PARTIDA"}
            </div>

            {/* MATCH FOUND */}
            {showMatchPanel && currentUser && (

                <>
                    {/* overlay NO bloquea clicks */}
                    <div
                        className="matchFound-overlay"
                        style={{ pointerEvents: "none" }}
                    />

                    <div className="matchFound-panel">

                        <div className="matchFound-title">
                            PARTIDA ENCONTRADA
                        </div>

                        <button
                            className="matchFound-button"
                            onClick={async () => {
                                try {
                                    const result = await acceptMatch(navigate);
                                    console.log("MATCH RESULT:", result);
                                } catch (err) {
                                    console.error("MATCH ERROR:", err);
                                }
                            }}
                        >
                            ACEPTAR
                        </button>

                    </div>
                </>
            )}

        </div>
    );
}