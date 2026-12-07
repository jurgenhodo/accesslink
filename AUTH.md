# Optional Google sign-in

The public directory works without an account. The sign-in box uses Google OAuth through NextAuth.js and does not ask for passwords or store profiles in a database. A browser session is represented by an HTTP-only cookie and expires following inactivity. No Google access or refresh tokens are saved in the session.

## Enable sign-in on a Next.js server

1. Create a **Web application** OAuth client in [Google Cloud](https://console.cloud.google.com/apis/credentials); configure the consent screen and any required test users. Register the exact callback URL, e.g. `https://YOUR-DOMAIN/api/auth/callback/google`. For development, add `http://localhost:3000/api/auth/callback/google`.
2. Set these server-only variables in your deployment, or in an untracked `.env.local` for local development:

   ```dotenv
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=<secure random secret, at least 32 characters>
   GOOGLE_CLIENT_ID=<web OAuth client ID from Google>
   GOOGLE_CLIENT_SECRET=<web OAuth client secret from Google>
   ```

   Use the real HTTPS origin for production. Generate a secret with `openssl rand -base64 32`. Do not commit secrets, use a `NEXT_PUBLIC_` prefix, or send values in chat.
3. Restart or redeploy the server. Open the page, choose **Continue with Google**, and complete Google's authorization with a test account. Confirm you're returned to AccessLink and able to sign out. Confirm search works in a signed-out window.

Static-only hosts cannot run the auth route. With the Next.js server running but credentials absent, the resource directory still works and the sign-in box displays its disabled state.

References: [NextAuth.js deployment](https://next-auth.js.org/deployment) and [Google provider setup](https://next-auth.js.org/providers/google).

Without OAuth credentials, the site displays a clearly labeled local demo form. The public sample is username `demo`, password `accesslink-demo`. The demo does not send or store input or create an account, and its visual session ends on reload.
