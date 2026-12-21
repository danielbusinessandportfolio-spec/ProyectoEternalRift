import { useState } from "react";

type Props = {
    lootBoxes: any[];
};

export function StoreLeft({ lootBoxes }: Props) {

    const [activeIndex, setActiveIndex] = useState(0);

    const currentBox = lootBoxes[activeIndex];

    const handleNext = () => {
        setActiveIndex((prev) =>
            prev + 1 < lootBoxes.length ? prev + 1 : 0
        );
    };

    const handlePrev = () => {
        setActiveIndex((prev) =>
            prev - 1 >= 0 ? prev - 1 : lootBoxes.length - 1
        );
    };

    if (!lootBoxes || lootBoxes.length === 0) {
        return <div className="store-left">No hay loot boxes</div>;
    }

    return (
        <div className="store-left">

            {/* LEFT SIDE SLIDE */}
            <div className="store-left-slide">

                <button className="store-slide-btn-left" onClick={handlePrev}>
                    &lt;
                </button>

                <img
                    src={currentBox.image}
                    alt={currentBox.name}
                    className="store-left-img"
                    fetchPriority="high"
                    decoding="async"
                />

                <button className="store-slide-btn-right" onClick={handleNext}>
                    &gt;
                </button>

                <div className="store-left-info">
                    <div className="store-left-info-title">
                        {currentBox.name}
                    </div>

                    <div className="store-left-info-text">
                        {currentBox.description} monedas
                    </div>
                </div>

            </div>

            {/* DOTS */}
            <div className="store-left-dots">

                {lootBoxes.map((_, i) => (
                    <button
                        key={i}
                        className={`dot ${i === activeIndex ? "active" : ""}`}
                        onClick={() => setActiveIndex(i)}
                    />
                ))}

            </div>

        </div>
    );
}