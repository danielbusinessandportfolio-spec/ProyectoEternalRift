import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const MIN_ROUTE_LOADING_MS = 360;
const MAX_CONTENT_WAIT_MS = 12000;
const FADE_OUT_MS = 200;

function preloadImage(url: string, signal: AbortSignal): Promise<void> {
    return new Promise(resolve => {
        if (signal.aborted) { resolve(); return; }

        const image = new Image();
        let finished = false;
        const timer = window.setTimeout(finish, MAX_CONTENT_WAIT_MS);

        function finish() {
            if (finished) return;
            finished = true;
            window.clearTimeout(timer);
            signal.removeEventListener("abort", finish);
            image.onload = null;
            image.onerror = null;
            resolve();
        }

        signal.addEventListener("abort", finish, { once: true });
        image.onload = () => {
            if (typeof image.decode === "function") {
                void image.decode().catch(() => {}).finally(finish);
            } else {
                finish();
            }
        };
        image.onerror = finish;
        image.src = url;
    });
}

function ensureLoadingOverlay(): HTMLElement {
    const existing = document.getElementById("initial-loading");
    if (existing) return existing;

    const overlay = document.createElement("div");
    overlay.id = "initial-loading";
    overlay.setAttribute("role", "status");
    overlay.setAttribute("aria-live", "polite");
    overlay.innerHTML = `
        <div class="loading-panel">
        <h1 class="loading-title">Eternal Rift</h1>
            <div class="loading-progress">
                <div class="loading-track" aria-hidden="true"><div class="loading-bar"></div></div>
                <div class="loading-meta"><span id="loading-percent">0%</span></div>
            </div>
        </div>`;

    document.body.appendChild(overlay);
    return overlay;
}

function isImageReady(url: string): boolean {
    const image = new Image();
    image.src = url;
    return image.complete && image.naturalWidth > 0;
}

export default function InitialImageLoader() {
    const { pathname } = useLocation();
    const hasLoadedInitialRoute = useRef(false);

    useLayoutEffect(() => {
        const isRouteChange = hasLoadedInitialRoute.current;
        hasLoadedInitialRoute.current = true;

        const controller = new AbortController();
        const startedAt = performance.now();
        let frame = 0;
        let hideTimer = 0;
        const overlay = ensureLoadingOverlay();
        const bar = overlay.querySelector<HTMLElement>(".loading-bar");
        const percent = document.getElementById("loading-percent");

        frame = window.requestAnimationFrame(() => {
            if (controller.signal.aborted) return;

            const urls = new Set<string>();

            document.querySelectorAll<HTMLImageElement>("#root img").forEach(image => {
                if (image.loading === "lazy" && !image.complete) return;
                const src = image.currentSrc || image.src;
                if (src) urls.add(src);
            });

            const imageUrls = Array.from(urls);
            const imageReadiness = imageUrls.map(isImageReady);
            const readyImages = imageReadiness.filter(Boolean).length;
            // API-backed panels render their own loading state. Do not block the
            // whole route transition while a remote endpoint is responding.
            const contentReady = true;
            const taskCount = imageUrls.length + 1;
            const readyTaskCount = readyImages + (contentReady ? 1 : 0);
            const initialReadyPercent = readyTaskCount / taskCount * 100;

            if (isRouteChange && initialReadyPercent >= 50) {
                overlay.style.opacity = "0";
                overlay.style.display = "none";
                return;
            }

            if (isRouteChange) {
                overlay.style.display = "grid";
                overlay.style.opacity = "0";
                void overlay.offsetWidth;
                overlay.style.opacity = "1";
            }

            let completedImages = readyImages;
            const update = () => {
                if (controller.signal.aborted) return;
                const completedTasks = completedImages + (contentReady ? 1 : 0);
                const progress = Math.round(completedTasks / taskCount * 90);
                if (bar) bar.style.width = `${Math.min(progress, 90)}%`;
                if (percent) percent.textContent = `${Math.min(progress, 90)}%`;
            };

            update();
            const imageLoads = imageUrls
                .filter((_, index) => !imageReadiness[index])
                .map(url => preloadImage(url, controller.signal).then(() => {
                    completedImages++;
                    update();
                }));

            const contentLoad = Promise.resolve();

            void Promise.all([Promise.all(imageLoads), contentLoad]).then(() => {
                if (controller.signal.aborted) return;

                const minimumRemaining = isRouteChange
                    ? Math.max(0, MIN_ROUTE_LOADING_MS - (performance.now() - startedAt))
                    : 0;

                hideTimer = window.setTimeout(() => {
                    if (controller.signal.aborted) return;
                    if (bar) bar.style.width = "100%";
                    if (percent) percent.textContent = "100%";
                    overlay.style.opacity = "0";
                    hideTimer = window.setTimeout(() => {
                        if (!controller.signal.aborted) overlay.style.display = "none";
                    }, FADE_OUT_MS);
                }, minimumRemaining);
            });
        });

        return () => {
            controller.abort();
            window.cancelAnimationFrame(frame);
            window.clearTimeout(hideTimer);
        };
    }, [pathname]);

    return null;
}
