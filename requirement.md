# Product Requirement Document

## Vision

A full AI-integrated ecommerce platform supporting Bangla, English, and mixed text (Manglish), built in three clear phases so v1 ships cleanly in 4 weeks without scope creep.

---

## Phase 1 — v1 Core Order-Confirmation Demo

**Timeline:** Weeks 1–4 (Dec 14, 2026 – Jan 10, 2027, ~2–3 hrs/day)

### Customer Web Chat Page
- Extracts `product`, `size`, `quantity`, `name`, `phone`, and `address` from free-form Bangla/English/mixed messages.

### Deterministic Validation
- Validates against MongoDB product catalog using Zod schemas.
- Enforces phone and address format rules (e.g. Bangladesh phone format).
- Never trusts LLM-generated prices, stock, or product names.

### Explicit Confirmation Step
- Renders an order summary for customer review.
- Requires explicit customer confirmation before persisting any order.
- No order is written to the `Order` collection without verified confirmation.

### Authenticated Owner Dashboard
- Owner login/auth routes (protected).
- Order list view.
- Chat transcript viewer per session.
- `"needs a person"` human-handoff status on orders/sessions.

### Success Metrics
- Week 1: Messages saved.
- Week 2: End-to-end confirmed order saved.
- Week 3: >= 18/20 accuracy on Bangla/English/mixed test orders with 0 false-confirmed orders.
- Week 4: Deployed demo, 2-min video, README, feedback from 3 shop owners.

---

## Phase 2 — v2 AI Storefront & Discovery (Post-v1)

- Browseable product catalog UI.
- Conversational shopping assistant (fabric, sizing, availability, delivery Q&A).
- Semantic and constraint-based product search (budget, color, size, category).
- Context-aware recommendations, size alternatives, and bundle suggestions backed strictly by live DB inventory.

---

## Phase 3 — v3 Post-Purchase, Operations & Channels (Post-v2)

- Self-serve order tracking, order edits/cancellations, and policy-checked returns/exchanges via chat.
- Merchant AI tools: listing/attribute enrichment, low-stock alerts, conversion/handoff analytics.
- External channel & payment integrations (Messenger/WhatsApp APIs, payment gateways, delivery tracking, multi-shop support).

---

## Risk & Security Requirements

- Never allow the LLM to invent products, variants, or prices (DB is the single source of truth).
- Protect owner dashboard routes; keep all API keys server-side; use synthetic/fake customer data during demo stages.
- Handle Groq free-tier rate limits gracefully with a user-friendly retry message and human handoff fallback.
