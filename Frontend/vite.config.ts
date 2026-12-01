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

            // Apunta a la carpeta src
            "@": path.resolve(__dirname, "./src"),

            // Apunta a la carpeta dir
            "#": path.resolve(__dirname, "./dist"),

            // Ejemplos adicionales:
            // "@components": path.resolve(__dirname, "./src/components"),
            // "@controllers": path.resolve(__dirname, "./src/controllers"),
            // "@styles": path.resolve(__dirname, "./src/styles"),
            // "@assets": path.resolve(__dirname, "./src/assets"),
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