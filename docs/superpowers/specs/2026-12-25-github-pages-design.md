# swarm.cafe on GitHub Pages: design

Status: approved 2026-12-25

- **Intent:** serve `https://swarm.cafe` from this repo; every push to `main` updates it.
- **Goals:** a hello world page, automatic publishing, HTTPS, `www` redirecting to the apex.
- **Non-goals:** real content, styling, a build step.
- **Constraints:** DNS is at Namecheap and changed by the owner. The email forwarding records (MX and SPF TXT) stay
  untouched. Every file in this repo is publicly reachable.

## Approaches

1. **Pages publishes the root of `main` (picked).** No workflow to maintain; a push is the deploy.
2. A custom GitHub Actions workflow: only pays off with a build step; can be switched to later.
3. A `gh-pages` branch: an extra step between the push and the live site.

## Design

- `index.html`: hello world. `CNAME`: `swarm.cafe`. `.nojekyll`: serve files as they are.
- GitHub: Pages source is `main`, path `/`; custom domain `swarm.cafe`; HTTPS enforced once the certificate exists.
- Namecheap: remove the `@` URL redirect and the `www` parking CNAME. Add `A @` for 185.199.108.153,
  185.199.109.153, 185.199.110.153 and 185.199.111.153, and `CNAME www swarm-cafe.github.io`.
- Check: push a small text change and see it on the live page.
