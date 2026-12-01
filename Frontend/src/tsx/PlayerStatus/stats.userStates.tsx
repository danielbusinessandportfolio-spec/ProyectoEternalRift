import { STATUSES } from "@/controllers/PlayerStatus/playerStatus.constants";
import type { PlayerStatusType } from "@/controllers/PlayerStatus/playerStatus.types";

type Props = {
    visibleItems: number;
    isClosing: boolean;
    onStatusSelect: (status: PlayerStatusType) => void;
};

export default function OptionB({
    visibleItems,
    isClosing,
    onStatusSelect,
}: Props) {
    return (
        <div className={`playerStatus-Option_B ${isClosing ? "closing" : ""}`}>
            <div className="state-container">

                {STATUSES.slice(0, visibleItems).map((status) => (
                    <div
                        key={status}
                        className="box-state"
                        onClick={() => onStatusSelect(status)}
                    >
                        {status}
                    </div>
                ))}

            </div>
        </div>
    );
}