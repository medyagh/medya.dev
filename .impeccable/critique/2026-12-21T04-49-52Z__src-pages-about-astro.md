---
target: contact page
total_score: 30
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 2
target_identity: "file:/Users/mg/workspace/medya.dev/src/pages/about.astro"
target_fingerprint: "sha256:7e1c619a232180e09462901cfe6ce75fb68a74db99151706386d36e71d6a6d86"
target_path: /Users/mg/workspace/medya.dev/src/pages/about.astro
timestamp: 2026-12-21T04-49-52Z
slug: src-pages-about-astro
---
⚠️ DEGRADED: single-context (sub-agents not requested; this harness only spawns them on explicit user request)

# Critique: contact page (src/pages/about.astro)

Score: 30/40 before changes, 32/40 after.

| # | Heuristic | Before | After | Note |
|---|---|---|---|---|
| 1 | Visibility of system status | 3 | 3 | Copy gives feedback; "Email me" doesn't say a mail app opens |
| 2 | Match with real world | 3 | 4 | Copy now names why someone writes (role, talk, open source) |
| 3 | User control and freedom | 3 | 3 | |
| 4 | Consistency and standards | 3 | 3 | Nav says Contact, URL is /about/, /contact/ is a 404 |
| 5 | Error prevention | 3 | 3 | No-JS fallback and Copy for people without a mail app |
| 6 | Recognition over recall | 4 | 4 | |
| 7 | Flexibility and efficiency | 3 | 3 | |
| 8 | Aesthetic and minimalist design | 3 | 4 | Six equal actions became three ranked ones plus two quiet links |
| 9 | Error recovery | 3 | 3 | |
| 10 | Help and documentation | 2 | 2 | Nothing says what to include or whether Medya is open to roles |

P1 (fixed): generic "Say hello" copy did not speak to talent hunters.
P1 (fixed): LinkedIn, a primary contact route, had the same weight as Twitter and GitHub.
P2 (fixed): six equal actions. P2 (fixed): no role under the name.
P3 (open): /about/ URL vs Contact label. P3 (fixed): border plus wide shadow. P3 (open): no mailto subject.
Detector after changes: 0 anti-patterns, 3 advisories (off-ramp sizes, #f1f5f9).
Lighthouse (dev server): accessibility 100, best practices 100.
