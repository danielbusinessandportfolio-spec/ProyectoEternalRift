import { useRef } from "react";

type Props = {
    lootBoxes: any[];
};

export function StoreCarousel({ lootBoxes }: Props) {
    const carouselRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (!carouselRef.current) return;

        carouselRef.current.scrollBy({
            left: direction === "left" ? -300 : 300,
            behavior: "smooth",
        });
    };

    return (

            <div className="store-carousel-container">

                <button
                    className="carousel-btn left"
                    onClick={() => scroll("left")}
                >
                    ◀
                </button>

                <div className="store-carousel" ref={carouselRef}>
                    {lootBoxes.map((box, index) => (
                        <div key={box.id} className="store-card">

                            <img
                                src={box.image}
                                alt={box.name}
                                className="store-card-img"
                            loading={index < 4 ? "eager" : "lazy"}
                                decoding="async"
                            />

                            <div className="store-card-text-wrapper">

                                <div className="store-card-text-name">
                                    {box.name}
                                </div>

                                <div className="store-card-text-cost">
                                    {box.cost} monedas
                                </div>

                            </div>

                        </div>
                    ))}
                </div>

                <button
                    className="carousel-btn right"
                    onClick={() => scroll("right")}
                >
                    ▶
                </button>

            </div>
    );
}