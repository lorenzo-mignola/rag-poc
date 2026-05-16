import { QdrantVectorStore } from "@langchain/qdrant";
import { Hono } from "hono";
import { dbConfig } from "../db.ts";
import { embeddings, model } from "../models.ts";

const ask = new Hono();

ask.get("/", async (c) => {
  const query = c.req.query("query");

  if (!query) {
    return c.text("Please provide a query parameter.", 400);
  }

  const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, dbConfig);

  const relevantDocs = await vectorStore.similaritySearch(query, 3);
  const context = relevantDocs.map((d) => d.pageContent).join("\n");

  const response = await model.invoke([
    ["system", `Rispondi usando solo questo contesto: ${context}`],
    ["human", query],
  ]);

  // return c.text(`You asked: ${query}\n\nResponse: ${response}`);
  return c.json({ query, response });
});

export default ask;
