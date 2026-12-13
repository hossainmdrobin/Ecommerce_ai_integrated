# Architecture

## Tech Stack

- Next.js (App Router)
- Node.js
- TypeScript
- MongoDB (Mongoose)
- LangGraph
- Zod
- Redux Toolkit + RTK Query (client-side chat/order state and server-state sync with API routes)
- Groq API (free tier; avoid heavy local Ollama models on 8 GB RAM for daily development)

---

## LangGraph Workflow Design

> Note: `langgraph` is a Python package and is not available on npm. The LangGraph *pattern* (typed state, nodes, edges, conditional router) is implemented in TypeScript under `src/graph/`, following the same node/edge semantics.

### v1 Graph Nodes

```
extract -> check -> ask -> confirm
```

- `extract` — LLM parses customer message into draft fields (`product`, `size`, `quantity`, `name`, `phone`, `address`).
- `check` — Deterministic Zod validation + MongoDB catalog lookup. Verifies SKU match, size availability, phone/address format.
- `ask` — Requests missing/ambiguous fields from the customer, or triggers human handoff (`"needs a person"`).
- `confirm` — Renders explicit order summary; persists order only after customer approval.

### Extensible Router

A single intent router plugs v2 (`product_qa`, `search_recommend`) and v3 (`order_status`, `return_exchange`) intents into the same graph without rewriting v1 nodes.

---

## Redux Toolkit & RTK Query

- **Redux Toolkit** — Client-side state for chat sessions, draft order fields, owner auth status, and escalation queue (`"needs a person"`).
- **RTK Query** — Server-state sync with `app/api/` routes: fetching product catalog, submitting orders, listing orders, and fetching transcripts. Keeps UI cache in sync without manual `useEffect` data fetching.
- All API keys and secrets remain server-side; RTK Query endpoints call Next.js API routes only.

---

## Core Data Models (MongoDB / Mongoose)

| Model | Key Fields |
|-------|------------|
| `Product` | SKU, title, aliases/Bangla keywords, variants/sizes, price, stock |
| `ChatSession` | messages, extracted draft state, status |
| `Order` | confirmed items, customer info, status (`confirmed`, `needs_a_person`) |
| `Owner` | admin auth credentials |

---

## Modular Directory Structure

```
src/
  graph/          # LangGraph nodes, state, edges (~100 lines each)
  validators/     # Zod schemas
  services/       # DB queries, Groq client, handoff
  models/         # Mongoose schemas
  store/          # Redux Toolkit slices + RTK Query API (~100 lines each)
  app/api/        # API routes
  components/     # UI components (~100 lines each)
```

Every file stays focused and ~100 lines or less where practical.
