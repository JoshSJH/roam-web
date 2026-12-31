import { preview } from "vite";

// Use the API so the test runner owns one process and can close it cleanly.
// Vite's CLI PID lock can mistake unreaped Linux zombies for running previews.
const server = await preview({
  preview: { host: "127.0.0.1", port: 4173, strictPort: true },
});
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.once(signal, () => server.httpServer.close(() => process.exit(0)));
}
