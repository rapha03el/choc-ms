import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
    server: {
        host: '0.0.0.0',
        cors: true,
        headers: {
            'ngrok-skip-browser-warning': 'true', // This bypasses the warning
        },
        hmr: {
            host: 'shorts-shell-footpath.ngrok-free.dev',
            protocol: 'wss',
            clientPort: 443,
        },
        allowedHosts: [
            '.ngrok-free.dev',
            'localhost'
        ]
    }
});