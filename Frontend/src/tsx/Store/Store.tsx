import "../../styles/Store/store.layout.css";
import "../../styles/Store/store.carousel.css";
import "../../styles/Store/store.dashboard.css";
import "../../styles/Store/store.top-Template.css";
import "../../styles/Store/store.rigth.css";
import "../../styles/Store/store.left.css";
import "../../styles/Store/store.visual.css";

import { useStoreData } from "./hooks/useStoreData";
import { StoreCarousel } from "./components/StoreCarousel";


import { StoreLeft } from "./components/StoreLeft";
import { StoreRight } from "./components/StoreRight";

export default function Store() {

    const { lootBoxes, lootBoxesRight } = useStoreData();

    return (
        <div className="dashboard-store">

            <div className="store-grid">

                {/* TOP */}
                <div className="store-top">

                    <div className="store-header">

                    <StoreLeft lootBoxes={lootBoxes} />
                    <StoreRight lootBoxes={lootBoxesRight} />

                    </div>

                </div>

                {/* BOTTOM */}
                <div className="store-bottom">

                    <div className="store-container">
                        <StoreCarousel lootBoxes={lootBoxes} />
                    </div>

                </div>

            </div>

        </div>
    );
}