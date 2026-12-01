import { useCallback, type RefObject } from "react";
import { useNavigate } from "react-router-dom";

import Carousel from "./TopPanel.Carousel";
import CarouselDots from "./Carousel.CarouselDots";

interface TopPanelProps {
    currentScene: {
        image: string;
        name: string;
        description: string;
    };
    currentIndex: number;
    setCurrentIndex: (index: number) => void;
    containerRef: RefObject<HTMLDivElement | null>;
}

export default function TopPanel({
    currentScene,
    currentIndex,
    setCurrentIndex,
    containerRef,
}: TopPanelProps) {
    // =========================================================
    // NAVIGATION
    // =========================================================
    const navigate = useNavigate();

    const handlePlay = useCallback(() => {
        navigate("/login");
    }, [navigate]);

    // =========================================================
    // RENDER
    // =========================================================
    return (
        <div className="dashboard-top-panel">
            <Carousel
                currentScene={currentScene}
                containerRef={containerRef}
                onPlay={handlePlay}
            />

            <CarouselDots
                currentIndex={currentIndex}
                onDotClick={setCurrentIndex}
            />
        </div>
    );
}