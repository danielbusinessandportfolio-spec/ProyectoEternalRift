import { SCENE_CONFIG, SCENE_SEQUENCE } from "./data/Scenes";

interface CarouselDotsProps {
    currentIndex: number;
    onDotClick: (index: number) => void;
}

export default function CarouselDots({
    currentIndex,
    onDotClick,
}: CarouselDotsProps) {
    return (
        <div className="main-dot-template">
            <div className="dot-container">
                {SCENE_SEQUENCE.map((sceneKey, index) => {
                    const scene = SCENE_CONFIG[sceneKey];

                    return (
                        <div
                            key={sceneKey}
                            className={`dot-image ${
                                index === currentIndex ? "active" : ""
                            }`}
                            onClick={() => onDotClick(index)}
                        >
                            <img
                                src={scene.image}
                                alt={scene.name}
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}