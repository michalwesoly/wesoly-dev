---
title: "Setting up wesoly.dev: email, DMARC and security headers on a $0 stack"
description: "A personal domain is a small attack surface of its own. This is how I set mine up, and the checks I would expect from any domain I investigate."
pubDate: 2026-12-15
tags: ["Email security", "DNS", "Hardening"]
draft: true
---

[Post body. Introduce the goal: an address and a website that do not depend on a single provider account, with the same baseline controls you would expect in a company environment.]

## Mail authentication first

[Explain SPF, DKIM and DMARC in one paragraph each, and why the policy starts at `p=none` before moving to reject.]

```
_dmarc.wesoly.dev  TXT  "v=DMARC1; p=none; rua=mailto:michal@wesoly.dev"
wesoly.dev         TXT  "v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all"
```

> [A pull quote or key takeaway from the post.]

## Headers that earn an A+

[Walk through the _headers file: CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, and what each one blocks.]
