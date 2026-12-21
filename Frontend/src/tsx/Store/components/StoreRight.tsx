type Props = {
    lootBoxes: any[];
};

export function StoreRight({ lootBoxes }: Props) {

    return (
        <div className="store-right">

            <div className="store-right-A">

                {lootBoxes.map((box) => (
                    <div key={box.id} className="store-box">

                        <div className="store-rigth-card-container">
                            <img
                                src={box.image}
                                alt={box.name}
                                className="store-rigth-card-img"
                                loading="eager"
                                decoding="async"
                            />
                        </div>

                        <div className="store-box-title">
                            {box.name}
                        </div>

                        <div className="store-box-price">
                            {box.cost} monedas
                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}