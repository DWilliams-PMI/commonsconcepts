# Commons skeleton

A throwaway learning sandbox: sign in through Auth0, then see the ID token and access token with the Commons claims (commons_user_id, org_id, station_id, role).

## Run it

1. Install Node.js LTS from nodejs.org (once)
2. In a terminal, from the repo root:

   ```
   cd skeleton
   copy .env.example .env.local      (Mac: cp .env.example .env.local)
   ```

3. Open `.env.local` and fill in the domain, client ID and audience from the Auth0 dashboard
4. Then:

   ```
   npm install
   npm run dev
   ```

5. Open http://localhost:5173 and click Sign in

## What to look for

- The Commons claims table on both tokens
- The access token's `aud` is the Commons API identifier
- `exp` minus `iat` is the token lifetime

This page only decodes tokens; it does not verify them. Verifying is the API's job (step 5).
