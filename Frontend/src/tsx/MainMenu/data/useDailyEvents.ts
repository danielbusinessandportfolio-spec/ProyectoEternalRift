import { useEffect, useState } from "react";
import { API_BASE_URL } from "../../../controllers/apiBaseUrl";

export type DailyEvent = {
    event_number: number;
    event_date: string;
    name?: string;
    is_active?: boolean;
};

export function useDailyEvents() {
    const [events, setEvents] = useState<DailyEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [now, setNow] = useState(Date.now());

    useEffect(() => {
        const loadEvent = async () => {
            try {
                const res = await fetch(
                    `${API_BASE_URL}?endpoint=dailyEvent`
                );

                const data = await res.json();

                if (data?.status !== "ok") {
                    setError(data?.message || "Error desconocido");
                    setEvents([]);
                    return;
                }

                if (Array.isArray(data.events)) {
                    setEvents(data.events);
                    setError(null);
                }
            } catch (err) {
                console.error(
                    "❌ Error cargando dailyEvent:",
                    err
                );

                setError("Error de red");
            } finally {
                setLoading(false);
            }
        };

        loadEvent();
    }, [API_BASE_URL]);

    useEffect(() => {
        const interval = setInterval(() => {
            setNow(Date.now());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return {
        events,
        loading,
        error,
        now,
    };
}
