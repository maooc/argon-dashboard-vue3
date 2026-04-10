import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            'components': path.resolve(__dirname, './src/components'),
            'modules': path.resolve(__dirname, './src/modules'),
            'store': path.resolve(__dirname, './src/store'),
            'router': path.resolve(__dirname, './src/router'),
            'core': path.resolve(__dirname, './src/core'),
            'utils': path.resolve(__dirname, './src/utils'),
            'layouts': path.resolve(__dirname, './src/layouts'),
        },
    },
    server: {
        host: '0.0.0.0',
        port: 5174,
    },
});
