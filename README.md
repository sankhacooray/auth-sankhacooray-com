# auth-sankhacooray-com

Public front-end for the sankhacooray central login service — the **admin
dashboard** at [auth.sankhacooray.com](https://auth.sankhacooray.com) where the
admin (bsc2fast) signs in, sees every app routed through auth, and assigns
allowed users.

A **thin wrapper**: it holds no secrets and runs no logic. It signs the admin in
with Google and calls the Apps Script backend
([`auth-sankhacooray-appscript`](https://github.com/sankhacooray/auth-sankhacooray-appscript),
private) over `fetch`.

```text
admin browser ── Sign in with Google ──> ID token
   └─ fetch  auth-appscript /exec?action=list|addUser|addApp&credential=<token>
```

## Files

- `index.html` — the dashboard (sign-in + app/user management).
- `config.js` — `AUTH_API_BASE` (the appscript `/exec`) + `GOOGLE_CLIENT_ID`. Not secret.
- `CNAME` — custom domain for GitHub Pages.

## Run locally

```bash
python3 -m http.server 4491   # then open http://localhost:4491
```
or VS Code → Run & Debug → **"Serve auth (Chrome)"**.

> The OAuth Client ID must list this origin under **Authorized JavaScript
> origins** (`https://auth.sankhacooray.com`, and `http://localhost:4491` for
> local dev), or Google sign-in fails with `origin_mismatch`.

## How apps use it

Each consumer site signs the user in with Google, then exchanges the ID token at
`…/exec?app=<id>&credential=<token>` for a short-lived HMAC token it sends to its
own backend. Allowlists live in a Google Sheet, editable here. See the appscript
repo for the token/registry details.
