// queue.timer.ts

let queueInterval: number | null = null;
let matchTimeout: number | null = null;

// =============================
// QUEUE TIMER
// =============================
export function startQueueTimer(
    setQueueTime: React.Dispatch<React.SetStateAction<number>>,
    setIsSearching: React.Dispatch<React.SetStateAction<boolean>>,
    setShowMatchPanel: React.Dispatch<React.SetStateAction<boolean>>
): void {

    if (queueInterval !== null) {
        clearInterval(queueInterval);
        queueInterval = null;
    }

    if (matchTimeout !== null) {
        clearTimeout(matchTimeout);
        matchTimeout = null;
    }

    setQueueTime(0);
    setIsSearching(true);
    setShowMatchPanel(false);

    const randomMatchTime = Math.floor(Math.random() * 11);

    queueInterval = window.setInterval(() => {
        setQueueTime((prev) => prev + 1);
    }, 1000);

    matchTimeout = window.setTimeout(() => {
        if (queueInterval !== null) {
            clearInterval(queueInterval);
            queueInterval = null;
        }

        setIsSearching(false);
        setShowMatchPanel(true);
    }, randomMatchTime * 1000);
}

// =============================
// STOP QUEUE
// =============================
export function stopQueueTimer(
    setQueueTime: React.Dispatch<React.SetStateAction<number>>,
    setIsSearching: React.Dispatch<React.SetStateAction<boolean>>,
    setShowMatchPanel: React.Dispatch<React.SetStateAction<boolean>>
): void {

    setIsSearching(false);
    setQueueTime(0);
    setShowMatchPanel(false);

    if (queueInterval !== null) {
        clearInterval(queueInterval);
        queueInterval = null;
    }

    if (matchTimeout !== null) {
        clearTimeout(matchTimeout);
        matchTimeout = null;
    }
}

// =============================
// FORMAT TIME
// =============================
export function formatQueueTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins}:${secs.toString().padStart(2, "0")}`;
}