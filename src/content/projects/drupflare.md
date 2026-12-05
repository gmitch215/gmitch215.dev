---
name: 'Drupflare'
repo: 'drupflare/worker'
url: 'https://github.com/drupflare/worker'
stars: 1
period: '2026-Present'
era: '2026'
languages: ['TypeScript', 'PHP']
category: 'Runtime'
categories: ['Runtime', 'Infrastructure', 'Web']
featured: true
archived: false
order: 2
---

Drupal 11 running on Cloudflare Workers, with PHP compiled to WebAssembly inside a Durable Object and that object's own SQLite as the database. No VPS, no container, no origin server, and no PHP extensions dropped to make it fit. A cached page costs 1 ms of Durable Object CPU. v1.0.3 ran 27 pinned production Drupal codebases through a 13-row capability lane and found 104 defects. v1.0.4 verified 94 of 95 module rows and fixed three request-state leaks, one of which logged an anonymous visitor in as the previous user. v1.0.5 added an R2 file store. WordPress support and a control plane are next, and the hosting-cost case, the reason it exists, is written up with every figure labeled measured or modelled.
