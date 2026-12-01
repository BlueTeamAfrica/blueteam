# MASTER_HANDOVER.md

Scope: this file covers blueteamafrica.com only. Other projects' plans live in private docs.

**Last updated:** 2026-12-01  
**Audience:** Claude Code (and any future technical partner) starting cold.

**Certainty labels**

| Label | Meaning |
|-------|---------|
| **CERTAIN** | Verified in repo files, CLAUDE.md files, or git remotes |
| **INFERRED** | Reasonable conclusion from naming, folder layout, or partial evidence — verify before acting |
| **UNKNOWN** | Not found in repos; do not assume |

---

## 1. Project Registry

| # | Project | Local path | GitHub repo | Live URL | Stack | Deploy | Status |
|---|---------|-----------|-------------|----------|-------|--------|--------|
| 1 | **blueteamafrica** (marketing site) | `~/Documents/blueteamafrica/` | `BlueTeamAfrica/blueteam` | `https://www.blueteamafrica.com` (**CERTAIN**) | Next.js 16, React 18, Tailwind, Firebase Admin (leads) | Vercel (**CERTAIN**) | Active — production |

### Notes

- **blueteam-portal** lives only in the standalone repo `~/Documents/blueteam-portal/`. The nested copy that used to be in `blueteamafrica/blueteam-portal/` was deliberately deleted — do not recreate it.

---

## 2. Infrastructure Map

### Firebase Projects

| Firebase project | Used by | Auth | Firestore | Admin SDK method |
|-----------------|---------|------|-----------|-----------------|
| **blueteamafrica marketing** | `blueteamafrica` leads API | Not used | `leads` collection (production) | `FIREBASE_SERVICE_ACCOUNT_KEY` (JSON) — **RESOLVED 2026-07-07**: key was present in Vercel prod but belonged to `sudanfcts-reporting` (wrong project), causing `PERMISSION_DENIED` on every write for ~208 days. Regenerated from correct `blueteamafrica` project and replaced. Verified working. |

> **IMPORTANT:** This site's Firebase project (`blueteamafrica`) is separate from every other product's. Do not mix configs.

### Vercel

| Vercel project | Repo | Custom domain |
|---------------|------|---------------|
| blueteamafrica marketing | `BlueTeamAfrica/blueteam` | `www.blueteamafrica.com` (**CERTAIN**) |

### DNS / Cloudflare / OPNsense

- **UNKNOWN** — no DNS, CDN, or firewall config found in this repo.

### GitHub Organizations

| Org | Projects |
|-----|---------|
| `BlueTeamAfrica` | blueteam |

---

## 3. Credentials Index

> **Locations only — no values stored here.**

| Secret | Where it lives | Notes |
|--------|---------------|-------|
| Firebase web config (marketing) | `~/Documents/blueteamafrica/.env.local` | 6 `NEXT_PUBLIC_FIREBASE_*` vars |

> **Rule:** Never commit `.env.local`, service account JSON, or any key to git. If a key appears in a README sample, rotate it.

---

## 4. Active Threads Log

Status markers: `[ ]` open, `[x]` closed/done, `[?]` unclear.

### blueteamafrica (marketing site)

| # | Thread | Certainty |
|---|--------|-----------|
| 1 | `[x]` **RESOLVED 2026-07-07** — Contact form Firestore write was silently failing for ~208 days. Root cause: `FIREBASE_SERVICE_ACCOUNT_KEY` held a service account from `sudanfcts-reporting` (Secure Reporter's Firebase project), not `blueteamafrica`. Admin SDK authenticated fine but got `PERMISSION_DENIED` on the actual write. Key regenerated from the correct project, replaced in Vercel. Verified: real document landed in `leads` collection in Firebase Console. Fallback path now returns `storage: "degraded"` instead of silently claiming success (commit 58d9fbb). | RESOLVED |
| 2 | `[ ]` Verify no image 404s on production (`public/images/`) | INFERRED from historical docs |
| 3 | `[ ]` `firestore.rules.temp` exists alongside `firestore.rules` — undetermined if stale or mid-change | CERTAIN file exists, UNKNOWN purpose |
| 4 | `[ ]` Uncommitted deletions of multiple `.md` report files staged on `main` as of 2026-07-03 audit — confirm intentional before `git add -A` | CERTAIN (git status) |

---

## 5. Roadmap Priority Order

Ordered by operational risk (production breakage) → user-facing functionality → infrastructure hygiene.

| Priority | Project | What | Why |
|----------|---------|------|-----|
| **1** | blueteamafrica | ~~Fix contact form Firestore write~~ **RESOLVED 2026-07-07** — wrong-project service account (`sudanfcts-reporting` key in `blueteamafrica` env), not missing creds. Key replaced, fallback logic hardened. | Fixed — verify `client_email` matches `blueteamafrica` project if key is ever rotated |

---

## 6. Key Contacts

> Placeholder structure — fill in names and emails manually.

| Role | Name | Email / Channel | Notes |
|------|------|----------------|-------|
| Owner / Technical lead | Mohamed El-Daby | contact@blueteamafrica.com | All projects |
| Hosting / Vercel billing | _(fill in)_ | _(fill in)_ | Vercel account owner |
| Firebase account admin | _(fill in)_ | _(fill in)_ | Owns Firebase console for the `blueteamafrica` project |

---

## Quick reference: which repo to edit

| Task | Edit here | Then push to |
|------|-----------|-------------|
| Marketing site content, leads API | `~/Documents/blueteamafrica/` | `BlueTeamAfrica/blueteam` |

> **Never** commit `.env.local` to any of these repos.  
> **Never** commit without being explicitly asked.  
> **Never** recreate a portal copy inside this repo — portal work happens only in `~/Documents/blueteam-portal/`.

---

*End of MASTER_HANDOVER.md*
