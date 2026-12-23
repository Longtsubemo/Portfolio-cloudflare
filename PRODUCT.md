# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Recruiters and hiring managers screening Longtsubemo Ngullie for an AI / LLM engineering role. They usually
arrive from a resume or application link and spend a minute or two deciding whether to shortlist. A smaller
second audience is technical interviewers who will open the live demos and read the source.

## Product Purpose
A personal portfolio that gets the visitor to believe, quickly, that this engineer ships working AI software,
and gives them an easy way to check it (live demos, source) and to make contact (email, LinkedIn, resume).
Success is a recruiter shortlisting or reaching out.

## Positioning
Every project is live and verifiable: three demos run on real infrastructure (Cloudflare Workers, D1, R2),
and every claim is a measured number from the project's own tests or benchmarks. The angle is
"AI engineer who measures what he ships": agents, MCP, LLM pipelines and on-device ML.

## Operating Context
Visitors open the page from a resume PDF, a job application, LinkedIn or GitHub, on desktop or phone.
Recruiters skim; engineers click through to demos and GitHub.

## Capabilities and Constraints
- Static HTML/CSS on Cloudflare Pages (free plan); no build step, no framework.
- Must stay free to host: no paid services, no heavy third-party scripts.
- Pages linked from the home page: /lilt/ (in-browser TTS demo), GrowthLoop dashboard + MCP endpoint,
  AI Career Copilot demo (Workers URLs under randomtools.workers.dev).

## Evidence on Hand
Measured project facts (from each project's RESUME_METRICS / README):
- Lilt: 3.5× real time on a laptop CPU; time to first audio 10.4 s → 0.92 s; idle memory 699 → 131 MB (−81%);
  zero network calls (socket-blocked test); 2.4% WER over 100 sentences.
- GrowthLoop: 7 MCP tools over stdio and OAuth Streamable HTTP; one service layer behind 100% of REST and MCP;
  287 passing tests (260 pytest, 27 Playwright).
- AI Career Copilot: 4 Gemini agents; persistent agent runtime with versioned prompts; discovery across
  4 ATS; 1,200+ automated tests; CI under 2 minutes.
- Employment at Hypergro.ai (Aug 2025 to Jul 2026), from the resume PDF: state its claims as written there.
- Live demos for all three. No testimonials, photos or press exist: do not invent any.

## Product Principles
1. Proof over adjectives: lead with measured numbers and live demos, never unverifiable claims.
2. A recruiter must get the point in under a minute; depth is one click away, not in the way.
3. Every demo link works; anything that can't be verified is left out.
4. Fast and light: the page itself is a demonstration of shipping well.

## Accessibility & Inclusion
WCAG 2.1 AA as a baseline; readable on phones; respects reduced motion.
