import {
    useCallback,
    useMemo,
    useState,
    type RefObject,
} from "react";

import { useTypewriter } from "./useTypewriter";

interface CarouselProps {
    currentScene: {
        image: string;
        name: string;
        description: string;
    };
    containerRef: RefObject<HTMLDivElement | null>;
    onPlay: () => void;
    onNext?: () => void;
    onPrev?: () => void;
}

export default function Carousel({
    currentScene,
    containerRef,
    onPlay,
    onNext,
    onPrev,
}: CarouselProps) {
    // =========================================================
    // STATE
    // =========================================================
    const [selected, setSelected] = useState(false);

    // =========================================================
    // TYPEWRITER
    // =========================================================
    const typedText = useTypewriter(currentScene.description);

    const characters = useMemo(
        () => typedText.split(""),
        [typedText]
    );

    const isTyping =
        typedText.length < currentScene.description.length;

    const startPurple = Math.max(
        0,
        typedText.length - 24
    );

    // =========================================================
    // EVENTS
    // =========================================================
    const handlePlay = useCallback(() => {
        setSelected(prev => !prev);
        onPlay();
    }, [onPlay]);

    // =========================================================
    // RENDER
    // =========================================================
    return (
        <div
            className="carousel-root"
            ref={containerRef}
        >
            <div className="carousel-container">
                <img
                    key={currentScene.name}
                    className="carousel-image"
                    src={currentScene.image}
                    alt={currentScene.name}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                />

                <div className="carousel-container-info">
                    <div
                        key={currentScene.name}
                        className="carousel-container-info-title animate"
                    >
                        {currentScene.name}
                    </div>

                    <div className="carousel-container-info-text">
                        {characters.map((char, index) => (
                            <span
                                key={index}
                                className={
                                    isTyping &&
                                    index >= startPurple
                                        ? "carousel-char carousel-char-active"
                                        : "carousel-char"
                                }
                            >
                                {char === " " ? "\u00A0" : char}
                            </span>
                        ))}

                        <span className="cursor">|</span>
                    </div>
                </div>

                <button
                    className="carousel-arrow arrow-left"
                    onClick={onPrev}
                >
                    ‹
                </button>

                <button
                    className="carousel-arrow arrow-right"
                    onClick={onNext}
                >
                    ›
                </button>

                <button
                    className={`carousel-container-bottom ${
                        selected ? "selected" : ""
                    }`}
                    onClick={handlePlay}
                >
                    Play
                </button>
            </div>
        </div>
    );
}