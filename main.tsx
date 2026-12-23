import React from "react";
import ReactDOM from "react-dom/client";
import { Auth0Provider } from "@auth0/auth0-react";
import App from "./App";

// Auth0Provider wires the whole page to the Auth0 tenant.
// The SDK uses the authorization code flow with PKCE automatically.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Auth0Provider
      domain={import.meta.env.VITE_AUTH0_DOMAIN}
      clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
      authorizationParams={{
        redirect_uri: window.location.origin, // the callback URL
        audience: import.meta.env.VITE_AUTH0_AUDIENCE // asks for an access token for the Commons API
      }}
    >
      <App />
    </Auth0Provider>
  </React.StrictMode>
);
