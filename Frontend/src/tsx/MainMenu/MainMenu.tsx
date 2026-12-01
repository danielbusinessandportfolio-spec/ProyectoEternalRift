import { useEffect, useRef, useState } from "react";

import "@/styles/main/TrendingCarousel.css";
import "@/styles/main/TrendingCarousel.Carousel.dot.css";
import "@/styles/main/ThrendingCarousel.PlayButtom.css";
import "@/styles/main/mainBottomPanel.css";
import "@/styles/main/mainBottomPanel.panelMid.css";
import "@/styles/main/mainBottomPanel.panelRight.css";
import "@/styles/main/mainBottomPanel.panelLeft.css";

import { initCarouselController } from "../../controllers/TrendingCarouselController";

import TopPanel from "./MainMenu.TopPanel";
import BottomPanel from "./MainMenu.BottomPanel";

import { SCENE_SEQUENCE, SCENE_CONFIG } from "./data/Scenes";

export default function TrendingCarousel() {
    // =========================================================
    // STATE
    // =========================================================
    const [currentIndex, setCurrentIndex] = useState(0);

    // =========================================================
    // REFS
    // =========================================================
    const containerRef = useRef<HTMLDivElement | null>(null);

    // =========================================================
    // INITIALIZE CAROUSEL
    // =========================================================
    useEffect(() => {
        if (!containerRef.current) return;

        return initCarouselController(
            ".carousel-root",
            SCENE_SEQUENCE.length,
            setCurrentIndex
        );
    }, []);

    // =========================================================
    // CURRENT SCENE
    // =========================================================
    const currentScene = SCENE_CONFIG[SCENE_SEQUENCE[currentIndex]];

    // =========================================================
    // RENDER
    // =========================================================
    return (
        <section className="dashboard-main-template">
            <div className="main-grid">
                <TopPanel
                    currentScene={currentScene}
                    currentIndex={currentIndex}
                    setCurrentIndex={setCurrentIndex}
                    containerRef={containerRef}
                />

                <BottomPanel />
            </div>
        </section>
    );
}