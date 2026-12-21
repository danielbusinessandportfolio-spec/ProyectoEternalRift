import { useEffect } from "react";

interface Props {
    banners: string[];
    currentBanner: number;
    setCurrentBanner: React.Dispatch<React.SetStateAction<number>>;
}

export default function LoginCarousel({
    banners,
    currentBanner,
    setCurrentBanner,
}: Props) {
    useEffect(() => {
        if (banners.length < 2) return;

        const nextBanner = banners[(currentBanner + 1) % banners.length];
        const image = new Image();
        image.decoding = "async";
        image.src = nextBanner;
    }, [banners, currentBanner]);

    return (
        <div className="dashboard-left">
            <div className="dashboard-left-image">
                <img
                    key={banners[currentBanner]}
                    src={banners[currentBanner]}
                    alt="Faction"
                    className="dashboard-left-image__img"
                />

                <button
                    type="button"
                    className="login-carousel-arrow login-carousel-arrow-left"
                    aria-label="Banner anterior"
                    onClick={() =>
                        setCurrentBanner(
                            (prev) => (prev - 1 + banners.length) % banners.length
                        )
                    }
                >
                    ❮
                </button>

                <button
                    type="button"
                    className="login-carousel-arrow login-carousel-arrow-right"
                    aria-label="Banner siguiente"
                    onClick={() =>
                        setCurrentBanner(
                            (prev) => (prev + 1) % banners.length
                        )
                    }
                >
                    ❯
                </button>

                <div className="carousel-dots">
                    {banners.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            className={`carousel-dot ${
                                index === currentBanner
                                    ? "carousel-dot--active"
                                    : ""
                            }`}
                            aria-label={`Mostrar banner ${index + 1}`}
                            aria-current={index === currentBanner ? "true" : undefined}
                            onClick={() => setCurrentBanner(index)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
