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
            <div className="carousel-dots-row">
                <div className="dot-container">
                    {SCENE_SEQUENCE.map((sceneKey, index) => {
                        const scene = SCENE_CONFIG[sceneKey];
                        const isActive = index === currentIndex;

                        return (
                            <button
                                key={sceneKey}
                                type="button"
                                className={"dot-image" + (isActive ? " active" : "")}
                                onClick={() => onDotClick(index)}
                                aria-label={"Mostrar escena " + (index + 1) + ": " + scene.name}
                                aria-current={isActive ? "step" : undefined}
                            >
                                <img
                                    src={scene.thumbnail}
                                    alt=""
                                    loading="lazy"
                                    decoding="async"
                                />
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
