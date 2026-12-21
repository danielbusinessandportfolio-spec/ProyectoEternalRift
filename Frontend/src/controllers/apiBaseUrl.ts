// The PHP API is copied into the same Render Docker image as the frontend.
// Use the same origin in production and keep the configurable URL for local dev.
export const API_BASE_URL = import.meta.env.PROD
    ? "/api/app.php"
    : import.meta.env.VITE_API_URL?.replace(/\/+$/, "") || "/api/app.php";
