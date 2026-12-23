import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Port 5173 must match the Allowed Callback, Logout and Web Origin URLs in Auth0
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true }
});
