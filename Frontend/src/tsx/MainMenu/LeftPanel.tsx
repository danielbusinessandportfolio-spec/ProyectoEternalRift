import { useDailyEvents } from "./data/useDailyEvents";
import DailyEventCard from "./DailyEventCard";

export default function LeftPanel() {
    const {
        events,
        loading,
        error,
        now,
    } = useDailyEvents();

    return (
        <div className="panel-left">
            <div className="left-top">
                Eventos Actuales
            </div>

            <div className="left-bottom">
                {loading && (
                    <div className="left-bottom-box">
                        <div className="left-bottom-box-text">
                            Cargando...
                        </div>
                    </div>
                )}

                {error && (
                    <div className="left-bottom-box">
                        <div className="left-bottom-box-text">
                            {error}
                        </div>
                    </div>
                )}

                {!loading && !error && events.length === 0 && (
                    <div className="left-bottom-box">
                        <div className="left-bottom-box-text">
                            No hay eventos activos
                        </div>
                    </div>
                )}

                {!loading && !error && events.map((event) => (
                    <DailyEventCard
                        key={`${event.event_number}-${event.event_date}`}
                        event={event}
                        now={now}
                    />
                ))}
            </div>
        </div>
    );
}