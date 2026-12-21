import { useDailyEvents } from "./data/useDailyEvents";
import { EVENT_CONFIG } from "./data/Events";
import DailyEventCard from "./DailyEventCard";

const fallbackEvents = Object.values(EVENT_CONFIG)
    .slice(0, 4)
    .map(({ event_number }) => ({ event_number, event_date: "" }));

export default function LeftPanel() {
    const { events, loading, error, now } = useDailyEvents();
    const visibleEvents = error && events.length === 0 ? fallbackEvents : events;

    return (
        <div className="panel-left">
            <div className="left-top">
                <span>Eventos Actuales</span>
                {error && (
                    <span className="events-error" role="status" aria-live="polite">
                        Sin conexión
                    </span>
                )}
            </div>
            <div className="left-bottom" aria-busy={loading}>
                {loading && (
                    <div className="left-bottom-box">
                        <div className="left-bottom-box-text">Cargando eventos...</div>
                    </div>
                )}
                {!loading && !error && events.length === 0 && (
                    <div className="left-bottom-box">
                        <div className="left-bottom-box-text">No hay eventos activos</div>
                    </div>
                )}
                {!loading && visibleEvents.map((event) => (
                    <DailyEventCard
                        key={event.event_number + "-" + (event.event_date || "offline")}
                        event={event}
                        now={now}
                        offline={!event.event_date}
                    />
                ))}
            </div>
        </div>
    );
}
