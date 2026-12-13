# Agent Rules

Strict engineering rules for Kilo Code / AI coding agents in this repository.

1. **Modularity (~100-line target):** Keep every `.ts`/`.tsx` file focused on a single responsibility (~100 lines max where practical). Split complex LangGraph nodes, validators, and UI components into small helper modules.

2. **Deterministic Truth Over LLM Output:** Never trust LLM-generated prices, stock availability, or final validation. All pricing, SKU matching, and phone/field checks must execute in TypeScript/Zod against MongoDB.

3. **No Unconfirmed Orders:** Never write to the `Order` collection until explicit customer confirmation is verified in the `confirm` step.

4. **Graceful Degradation:** Wrap Groq calls with timeout/rate-limit handling; on failure, return a clear retry message and flag the session as `"needs a person"`.

5. **Security First:** Never expose `GROQ_API_KEY`, `MONGODB_URI`, or auth secrets to client components or commit `.env` files. Validate and authorize all owner dashboard endpoints.

6. **Phase Discipline:** Implement v1 requirements cleanly first without prematurely building v2/v3 UI or external integrations unless explicitly instructed, while keeping schemas and graph routers extensible.
