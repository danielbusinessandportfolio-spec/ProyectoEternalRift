import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({

    // ============================
    // Plugins
    // ============================

    plugins: [
        react(),
    ],

    // ============================
    // Ruta base del proyecto
    // ============================

    base: "/",

    // ============================
    // Alias para importaciones
    // ============================

    resolve: {
        alias: {

            "@": path.resolve(__dirname, "./src"),

            "#": path.resolve(__dirname, "./public"),
        },
    },

    // ============================
    // Servidor de desarrollo
    // ============================

    server: {
        host: true,

        watch: {
            usePolling: true,
            interval: 100,
        },
    },

    // ============================
    // Configuración de compilación
    // ============================

    build: {
        outDir: "dist",
        sourcemap: false,
        minify: "esbuild",
    },

});