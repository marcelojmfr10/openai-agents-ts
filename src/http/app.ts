import { Hono } from "Hono";

export const app = new Hono();

app.get("/api/health", (c) => c.json({ ok: true, message: "hola" }));
