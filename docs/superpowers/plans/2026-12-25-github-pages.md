# swarm.cafe on GitHub Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Serve a hello world page at `https://swarm.cafe`, updated by every push to `main`.

**Architecture:** GitHub Pages publishes the root of `main` directly. Namecheap DNS points the domain at GitHub.

**Tech Stack:** static HTML, GitHub Pages, `gh`

**Spec:** `docs/superpowers/specs/2026-12-25-github-pages-design.md`

## Global Constraints

- Repo `swarm-cafe/swarm.cafe.page`, branch `main`, path `/`, domain `swarm.cafe`.
- The owner makes every DNS change; the MX and SPF TXT records stay untouched.

## Review Focus

- `www.swarm.cafe` and plain `http://` redirect to `https://swarm.cafe/` (Task 2, step 4).
- Email forwarding records survive the DNS change (Task 2, step 2).

---

### Task 1: Publish the page

**Files:** Create `index.html`, `CNAME`, `.nojekyll`

- [ ] **Step 1:** Create `index.html`: a valid HTML5 page (`lang`, charset, viewport, title `swarm.cafe`) whose body is
  `<h1>Hello, world!</h1>`. `CNAME` holds the one line `swarm.cafe`; `.nojekyll` is empty.
- [ ] **Step 2:** Commit, then `git push -u origin main`.
- [ ] **Step 3:** Turn on Pages:
  `gh api -X POST repos/swarm-cafe/swarm.cafe.page/pages -f 'source[branch]=main' -f 'source[path]=/'`.
  If the response's `cname` is not `swarm.cafe`, set it: `gh api -X PUT repos/swarm-cafe/swarm.cafe.page/pages -f cname=swarm.cafe`.
- [ ] **Step 4:** Once `gh api repos/swarm-cafe/swarm.cafe.page/pages/builds/latest --jq .status` prints `built`, run
  `curl -s --resolve swarm.cafe:80:185.199.108.153 http://swarm.cafe/`. Expected: contains `Hello, world!`, before any DNS change.

### Task 2: Move the domain and prove the deploy

- [ ] **Step 1 (owner):** In Namecheap, make the DNS changes listed in the spec.
- [ ] **Step 2:** `resolvectl query --cache=no --type=A swarm.cafe` shows only the four GitHub addresses, `www` is a CNAME
  to `swarm-cafe.github.io`, and the five `eforward` MX records and the SPF TXT record are still there.
- [ ] **Step 3:** Once `gh api repos/swarm-cafe/swarm.cafe.page/pages --jq .https_certificate.state` prints `approved`, run
  `gh api -X PUT repos/swarm-cafe/swarm.cafe.page/pages -F https_enforced=true`.
- [ ] **Step 4:** `curl -sIL` on `http://swarm.cafe` and `https://www.swarm.cafe` both end at `https://swarm.cafe/` with 200.
- [ ] **Step 5:** Change the heading to `Hello, world from swarm.cafe!`, commit and push to `main`. Expected: with no other
  action, `curl -s https://swarm.cafe/` shows the new text (the CDN may cache the old page for up to 10 minutes).
