"use client";

import { useEffect, useId, useState } from "react";
import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";

type Availability = "checking" | "ready" | "disabled" | "unreachable";

function SignInActions() {
  const { status } = useSession();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function changeSession() {
    setPending(true);
    setFailed(false);
    try {
      if (status === "authenticated") {
        await signOut({ redirect: false });
      } else {
        await signIn("google");
      }
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  if (status === "loading") return <p role="status">Checking your session…</p>;

  return (
    <div className="sign-in-actions">
      {status === "authenticated" && <p role="status">You’re signed in.</p>}
      <button type="button" onClick={changeSession} disabled={pending}>
        {status === "authenticated" ? "Sign out" : "Continue with Google"}
      </button>
      {failed && <p role="alert">Couldn’t complete that request. Please try again.</p>}
    </div>
  );
}

export default function SignIn() {
  const title = useId();
  const [availability, setAvailability] = useState<Availability>("checking");

  useEffect(() => {
    const controller = new AbortController();
    async function checkProviders() {
      try {
        const response = await fetch("/api/auth/providers", { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error("Provider lookup failed.");
        const providers: unknown = await response.json();
        if (!controller.signal.aborted) {
          setAvailability(providers && typeof providers === "object" && "google" in providers ? "ready" : "disabled");
        }
      } catch {
        if (!controller.signal.aborted) setAvailability("unreachable");
      }
    }
    void checkProviders();
    return () => controller.abort();
  }, []);

  return (
    <section className="sign-in" id="sign-in" aria-labelledby={title}>
      <h2 id={title}>Sign in</h2>
      <p>You can browse all resources without an account.</p>
      {availability === "checking" && <p role="status">Checking sign-in availability…</p>}
      {availability === "disabled" && <p role="status">Google sign-in hasn’t been enabled yet.</p>}
      {availability === "unreachable" && <p role="status">Sign-in is temporarily unavailable. You can still browse resources.</p>}
      {availability === "ready" && (
        <SessionProvider refetchOnWindowFocus>
          <SignInActions />
        </SessionProvider>
      )}
    </section>
  );
}
