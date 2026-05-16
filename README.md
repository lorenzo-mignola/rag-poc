# RAG POC

Proof-of-concept project to test a Retrieval-Augmented Generation system.

## Start

```sh
docker compose up
ollama serve
pnpm install
pnpm run dev
```

## Ingest text

```sh
xh GET http://localhost:3000/start
```

## Query

```sh
xh GET http://localhost:3000/ask\?query\=
```
