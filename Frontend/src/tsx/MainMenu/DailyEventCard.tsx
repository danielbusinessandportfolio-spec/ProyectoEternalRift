import { EVENT_CONFIG } from "./data/Events";

type Props = {
    event: {
        event_number: number;
        event_date: string;
    };
    now: number;
    offline?: boolean;
};

function formatTime(ms: number) {
    if (ms <= 0) return "00:00:00";

    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

export default function DailyEventCard({ event, now, offline = false }: Props) {
    const eventTime = event.event_date
        ? new Date(event.event_date + "T23:59:59").getTime()
        : 0;
    const remaining = eventTime - now;
    const eventData = EVENT_CONFIG[event.event_number];

    if (!eventData) return null;

    return (
        <div className={"left-bottom-box" + (offline ? " is-offline" : "")}>
            <div className="left-bottom-box-img">
                <img src={eventData.image} alt={eventData.name} />
            </div>
            <div className="left-bottom-box-info">
                <div className="left-bottom-box-text">{eventData.name}</div>
                <div className="left-bottom-box-number">
                    {offline ? "Esperando conexión" : formatTime(remaining)}
                </div>
            </div>
        </div>
    );
}
