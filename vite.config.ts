import {defineConfig} from 'vite'

export default defineConfig({
    base: '/xml-parse/',
    build: {
        outDir: 'dist',
    },
    server: {
        open: true
    }
})