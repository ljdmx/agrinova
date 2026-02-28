# Architecture Decision Record: AgriNova Static Core

## ADR 0001: Tech Stack Selection
- **Status**: Accepted
- **Context**: Need a world-class, high-performance marketing platform for Smart Agriculture.
- **Decision**: Next.js 15+ with App Router and `output: 'export'`. 
- **Rationale**: Best-in-class performance, SEO, and developer experience for static sites. Framer Motion for kinetic physics.

## ADR 0002: Token-Driven Styling
- **Status**: Accepted
- **Context**: DDFM §1 requirement for zero design drift.
- **Decision**: Tailwind CSS with OKLCH color tokens and custom utility layers.
- **Rationale**: Perceptual linearity in colors and maintainable design-to-code pipeline.

## ADR 0003: Content & SEO Architecture
- **Status**: Accepted
- **Context**: FSPC §18 mandate for structural SEO.
- **Decision**: JSON-LD Schema.org for Organization and Product types. 
- **Rationale**: Maximizes visibility for enterprise-grade "Smart Agriculture" queries.

---

# Architecture Brief
- **Runtime**: Node.js 20+
- **Frontend**: Next.js 15 (App Router, Static Export)
- **Styling**: Tailwind CSS 4.0 + CSS Modules
- **Animations**: Framer Motion 12+
- **Deployment**: Vercel / Cloudflare Pages (Edge)
- **i18n**: next-intl (JSON-based)

# FinOps Cost Estimation
- **Tier**: Serverless (Free/Growth)
- **Monthly Min**: $0 (Global Edge)
- **Peak Latency Driver**: Image optimization & 3D assets.
- **Cost Driver**: Bandwidth for high-res drone footage (if hosted).
