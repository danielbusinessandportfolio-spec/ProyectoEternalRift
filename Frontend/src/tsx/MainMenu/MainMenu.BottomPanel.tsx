import LeftPanel from "./LeftPanel";
import MidPanel from "./MidPanel";
import RightPanel from "./RightPanel";

export default function BottomPanel() {
    return (
        <div className="dashboard-bottom-panel">

            <LeftPanel />

            <MidPanel />

            <RightPanel />

        </div>
    );
}