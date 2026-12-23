import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";

const NS = "https://commons.publicmedia.tech/"; // must match the namespace in the Auth0 Action

// A JWT is three base64url parts: header.payload.signature. This only decodes;
// it does NOT verify the signature. Verifying is the API's job (step 5).
function decode(jwt: string) {
  const part = (s: string) =>
    JSON.parse(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")));
  const [h, p] = jwt.split(".");
  return { header: part(h), payload: part(p) };
}

function TokenCard({ title, raw, note }: { title: string; raw: string; note: string }) {
  const { header, payload } = decode(raw);
  const commons = Object.fromEntries(
    Object.entries(payload)
      .filter(([k]) => k.startsWith(NS))
      .map(([k, v]) => [k.replace(NS, ""), v])
  );
  const time = (t?: number) => (t ? new Date(t * 1000).toLocaleString() : "");
  return (
    <section style={card}>
      <h2 style={{ margin: "0 0 4px" }}>{title}</h2>
      <p style={{ margin: "0 0 12px", color: "#5b6678" }}>{note}</p>
      <h3>Commons claims</h3>
      {Object.keys(commons).length ? (
        <table>
          <tbody>
            {Object.entries(commons).map(([k, v]) => (
              <tr key={k}>
                <td style={{ paddingRight: 16, fontWeight: 600 }}>{k}</td>
                <td style={{ fontFamily: "monospace" }}>{String(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ color: "#b44a3a" }}>
          None found. Check the Action is deployed and in the post-login flow, and that this user has app_metadata.
        </p>
      )}
      <h3>Key standard claims</h3>
      <ul>
        <li>iss (issuer): {payload.iss}</li>
        <li>aud (audience): {JSON.stringify(payload.aud)}</li>
        <li>sub (Auth0 user ID): {payload.sub}</li>
        <li>iat (issued): {time(payload.iat)}</li>
        <li>exp (expires): {time(payload.exp)}</li>
      </ul>
      <details>
        <summary>Full header and payload</summary>
        <pre style={pre}>{JSON.stringify({ header, payload }, null, 2)}</pre>
      </details>
      <details>
        <summary>Raw token (paste into jwt.io to compare)</summary>
        <pre style={{ ...pre, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>{raw}</pre>
      </details>
    </section>
  );
}

export default function App() {
  const { isLoading, isAuthenticated, error, user, loginWithRedirect, logout, getIdTokenClaims, getAccessTokenSilently } =
    useAuth0();
  const [idToken, setIdToken] = useState<string>();
  const [accessToken, setAccessToken] = useState<string>();

  useEffect(() => {
    if (!isAuthenticated) return;
    getIdTokenClaims().then((c) => setIdToken(c?.__raw));
    getAccessTokenSilently().then(setAccessToken).catch((e) => console.error(e));
  }, [isAuthenticated, getIdTokenClaims, getAccessTokenSilently]);

  if (isLoading) return <p style={page}>Loading…</p>;

  return (
    <main style={page}>
      <h1>Commons skeleton</h1>
      {error && <p style={{ color: "#b44a3a" }}>Error: {error.message}</p>}
      {!isAuthenticated ? (
        <>
          <p>Sign in through the Commons identity broker (Auth0).</p>
          <button style={btn} onClick={() => loginWithRedirect()}>Sign in</button>
        </>
      ) : (
        <>
          <p>
            Signed in as <strong>{user?.email ?? user?.name}</strong>{" "}
            <button style={btn} onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
              Sign out
            </button>
          </p>
          {idToken && <TokenCard title="ID token" raw={idToken} note="Who you are. For this web page only; never sent to APIs." />}
          {accessToken && (
            <TokenCard title="Access token" raw={accessToken} note="What you may do. This is what an API or service provider reads." />
          )}
        </>
      )}
    </main>
  );
}

const page = { fontFamily: "Inter, system-ui, sans-serif", maxWidth: 900, margin: "32px auto", padding: "0 16px", color: "#354254" };
const card = { border: "1px solid #d9dee6", borderRadius: 8, padding: 20, margin: "16px 0", background: "#f4f6f9" };
const pre = { background: "#fff", padding: 12, borderRadius: 6, fontSize: 12, overflowX: "auto" as const };
const btn = { background: "#354254", color: "#fff", border: 0, borderRadius: 6, padding: "8px 16px", cursor: "pointer" };
