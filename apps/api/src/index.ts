import { serve } from "@hono/node-server";
import { Hono } from "hono";

const app = new Hono();

app.get("/", (context) => {
  return context.json({ message: "Hello from API" });
});

const port = Number(process.env["PORT"]) || 3001;
serve({ fetch: app.fetch, port }, (info) => {
  console.log(`API server running on http://localhost:${String(info.port)}`);
});

export default app;
