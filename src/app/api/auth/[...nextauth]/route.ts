import NextAuth, { type NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type AuthContext = { params: Promise<{ nextauth: string[] }> };

function getOptions(): NextAuthOptions | null {
  const { NEXTAUTH_URL, NEXTAUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;
  if (!NEXTAUTH_URL || !NEXTAUTH_SECRET || NEXTAUTH_SECRET.length < 32 || !GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
    return null;
  }
  return {
    providers: [GoogleProvider({ clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET })],
    secret: NEXTAUTH_SECRET,
    session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
    callbacks: {
      // Sign-in needs only an authenticated session, not a copy of the user's profile.
      jwt({ token }) {
        return { sub: token.sub };
      },
      session({ session }) {
        return { expires: session.expires };
      },
    },
  };
}

async function handle(request: NextRequest, context: AuthContext): Promise<Response> {
  const options = getOptions();
  if (!options) {
    const { nextauth } = await context.params;
    const headers = { "Cache-Control": "no-store" };
    if (request.method === "GET" && nextauth.length === 1 && nextauth[0] === "providers") {
      return Response.json({}, { headers });
    }
    return Response.json({ error: "Sign-in is not configured." }, { status: 503, headers });
  }
  return NextAuth(request, context, options);
}

export { handle as GET, handle as POST };
