import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { logger } from "hono/logger";
import ask from "./route/ask.ts";
import start from "./route/start.ts";

const app = new Hono();

app.use(logger());

app.route("/start", start);
app.route("/ask", ask);

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
