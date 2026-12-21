import { useState } from "react";

import Store_Sale_01 from "/Store/Store_Sale/Store_Sale_01.png";
import Store_Sale_02 from "/Store/Store_Sale/Store_Sale_02.png";
import Store_Sale_03 from "/Store/Store_Sale/Store_Sale_03.png";
import Store_Sale_04 from "/Store/Store_Sale/Store_Sale_04.png";
import Store_Sale_05 from "/Store/Store_Sale/Store_Sale_05.png";
import Store_Sale_06 from "/Store/Store_Sale/Store_Sale_06.png";

const items = [
    {
        image: Store_Sale_01,
        title: "Pack inicial",
        subtitle: "del grid",
    },
    {
        image: Store_Sale_02,
        title: "Armadura",
        subtitle: "Eterea",
    },
    {
        image: Store_Sale_03,
        title: "Pack inicial",
        subtitle: "del grid",
    },
    {
    image: Store_Sale_04,
    title: "Capa del Vacío",
    subtitle: "Arcana Oscura",
    },
    {
        image: Store_Sale_05,
        title: "Arco Nebular",
        subtitle: "Luz Cósmica",
    },
    {
        image: Store_Sale_06,
        title: "Bastón de Nebulosa",
        subtitle: "Pulso Estelar",
    },
];

export default function MidPanel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const visibleItems = 3;
    const maxIndex = items.length - visibleItems;

    const previousItem = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? maxIndex : prev - 1
        );
    };

    const nextItem = () => {
        setCurrentIndex((prev) =>
            prev === maxIndex ? 0 : prev + 1
        );
    };

    return (
        <div className="panel-mid">

            <div className="mid-top">
                Tienda destacada
            </div>

            <div className="mid-bottom">

                <button
                    className="mid-arrow left" aria-label="Productos anteriores"
                    onClick={previousItem}
                >
                    ‹
                </button>

                <div className="mid-carousel-viewport">

                    <div
                        className="mid-carousel-track"
                        style={{
                            transform: `translateX(calc(${currentIndex} * -33.333% - ${currentIndex} * 0.25vw))`,
                        }}
                    >
                        {items.map((item, index) => (
                            <div
                                key={index}
                                className="mid-bottom-box"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="mid-bottom-image"
                                loading={index < 3 ? "eager" : "lazy"}
                                    decoding="async"
                                />

                                <div className="mid-bottom-text">
                                    {item.title}
                                    <br />
                                    {item.subtitle}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

                <button
                    className="mid-arrow right" aria-label="Productos siguientes"
                    onClick={nextItem}
                >
                    ›
                </button>

            </div>

        </div>
    );
}