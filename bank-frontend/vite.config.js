import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins:[react()],
    server:{
        proxy:{
            '/home':'http://localhost:8080',
            '/register':'http://localhost:8080',
            '/login':'http://localhost:8080',
            '/createAccount':'http://localhost:8080',
            '/viewAccount':'http://localhost:8080',
            '/deposit':'http://localhost:8080',
            '/withdraw':'http://localhost:8080',
            '/balance':'http://localhost:8080',
            '/history':'http://localhost:8080'
        }
    }
})