import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/controllers/apiBaseUrl";

import "../../../styles/userProfile/Dashboard-Left.css";
import "../../../styles/userProfile/Dashboard-Right.css";
import "../../../styles/userProfile/match-found.css";
import "../../../styles/userProfile/playerStatus-Option_B.css";
import "@/styles/userProfile/UserProfile.css";
import "../../../styles/userProfile/UserProfile.css";
import "@/styles/userProfile/Dashboard-Left.PlayerStatus.css";

import {
    characters,
    type CharacterData,
} from "@/controllers/PlayerStats/characters/characters.data";

import {
    currentUser,
    setCurrentUser,
} from "@/controllers/userData";


export default function DashboardRight({ navigate }: any) {

    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);

    const currentCharacter: CharacterData = characters[currentIndex];

    // =========================================================
    // LOAD CHARACTER
    // =========================================================
    useEffect(() => {

        const loadCharacter = async () => {
            try {

                if (!currentUser.username) {
                    return;
                }

                const res = await fetch(
                    `${API_BASE_URL}?endpoint=character&username=${currentUser.username}`
                );

                const data = await res.json();

                const backendCharacter = data?.character;

                if (backendCharacter) {

                    const index = characters.findIndex(
                        character => character.name === backendCharacter
                    );

                    if (index !== -1) {

                        setCurrentIndex(index);

                        setCurrentUser({
                            ...currentUser,
                            character: backendCharacter,
                        });
                    }
                }

            } catch (err) {
                console.error("Error loading character:", err);

            } finally {
                setLoading(false);
            }
        };

        loadCharacter();

    }, []);

    // =========================================================
    // SAVE CHARACTER
    // =========================================================
    const saveCharacter = async (characterName: string) => {

        setCurrentUser({
            ...currentUser,
            character: characterName,
        });

        try {

            await fetch(`${API_BASE_URL}?endpoint=character`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: currentUser.username,
                    character: characterName,
                }),
            });

        } catch (err) {
            console.error("Error saving character:", err);
        }
    };

    // =========================================================
    // PREVIOUS CHARACTER
    // =========================================================
    const previousCharacter = () => {

        setCurrentIndex(previous => {

            const newIndex =
                previous === 0
                    ? characters.length - 1
                    : previous - 1;

            saveCharacter(characters[newIndex].name);

            return newIndex;
        });
    };

    // =========================================================
    // NEXT CHARACTER
    // =========================================================
    const nextCharacter = () => {

        setCurrentIndex(previous => {

            const newIndex =
                previous === characters.length - 1
                    ? 0
                    : previous + 1;

            saveCharacter(characters[newIndex].name);

            return newIndex;
        });
    };

    // =========================================================
    // LOADING
    // =========================================================
    if (loading) {
        return (
            <div className="dashboard-right">
                <div>Cargando personaje...</div>
            </div>
        );
    }

    // =========================================================
    // RENDER
    // =========================================================
    return (
        <div className="dashboard-right">

            <div className="startMatch-text_A">
                BUSCAR PARTIDA
            </div>

            <div className="startMatch-text_B">
                CLASIFICATORIA SOLO/DUO
            </div>

            <button
                className="carousel-button left"
                onClick={previousCharacter}
            >
                ◀
            </button>

            <div className="startMatch-image">
                <img
                    src={currentCharacter.image}
                    alt={currentCharacter.name}
                />
            </div>

            <div className="player-panel">
                <div className="player-panel-name">
                    {currentCharacter.name}
                </div>
            </div>

            <button
                className="carousel-button right"
                onClick={nextCharacter}
            >
                ▶
            </button>

            <div
                className="inqueue-actions"
                onClick={() => {
                    saveCharacter(currentCharacter.name);
                    navigate("/GameSearch");
                }}
            >
                BUSCAR PARTIDA
            </div>

        </div>
    );
}
