import { Ollama, OllamaEmbeddings } from "@langchain/ollama";

export const embeddings = new OllamaEmbeddings({
  model: "nomic-embed-text",
  baseUrl: process.env.OLLAMA_URL,
});

export const model = new Ollama({
  model: "gemma4",
  baseUrl: process.env.OLLAMA_URL,
});
