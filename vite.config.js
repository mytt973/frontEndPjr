import { defineConfig } from "vite";
import fs from "fs";
import path from "path";
import react from "@vitejs/plugin-react";
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    http: {
      //     key: fs.readFileSync(path.resolve(__filename, "../certs/cle.key")),
      //     cert: fs.readFileSync(path.resolve(__filename, "../certs/certifica.crt")),
    },
    port: 3000, // ou tout autre port que tu utilises
  },
  // // // server: {
  //   host: true,
  //   watch: {
  //      usePolling: true,
  //   },
  // },
});
