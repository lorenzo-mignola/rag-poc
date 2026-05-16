import { QdrantVectorStore } from "@langchain/qdrant";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { Hono } from "hono";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "url";
import { dbConfig } from "../db.ts";
import { embeddings } from "../models.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const start = new Hono();

const getPhrases = (): string[] => {
  const filePath = path.join(__dirname, "../data", "data.json");
  return JSON.parse(readFileSync(filePath, "utf-8"));
};

start.get("/", async (c) => {
  try {
    const phrases = getPhrases();

    const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 500, chunkOverlap: 200 });

    const docs = await splitter.createDocuments(phrases);

    await QdrantVectorStore.fromDocuments(docs, embeddings, dbConfig);

    return c.text("Phrases have been processed and stored in Qdrant.");
  } catch (error) {
    console.error("Error processing phrases:", error);
    return c.text("An error occurred while processing phrases.", 500);
  }
});

export default start;
