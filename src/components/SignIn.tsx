"use client";

import { useEffect, useId, useState } from "react";
import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";

type Availability = "checking" | "ready" | "disabled" | "unreachable";

type SignInLocale = "en" | "sq" | "es";

const signInCopy = {
  en: {
    title: "Sign in",
    description: "You can browse all resources without an account.",
    checking: "Checking sign-in availability…",
    disabled: "Google sign-in hasn’t been enabled yet.",
    unreachable: "Sign-in is temporarily unavailable. You can still browse resources.",
    session: "Checking your session…",
    signedIn: "You’re signed in.",
    signOut: "Sign out",
    signIn: "Continue with Google",
    error: "Couldn’t complete that request. Please try again.",
  },
  sq: {
    title: "Hyni në llogari",
    description: "Mund t’i shfletoni të gjitha burimet pa pasur një llogari.",
    checking: "Po kontrollojmë nëse mund të hyni në llogari…",
    disabled: "Hyrja me Google nuk është aktivizuar ende.",
    unreachable: "Për momentin nuk mund të hyni në llogari. Mund të vazhdoni t’i shfletoni burimet.",
    session: "Po kontrollojmë sesionin tuaj…",
    signedIn: "Keni hyrë në llogari.",
    signOut: "Dilni nga llogaria",
    signIn: "Vazhdoni me Google",
    error: "Kërkesa nuk u përfundua. Provoni përsëri.",
  },
  es: {
    title: "Iniciar sesión",
    description: "Puedes consultar todos los recursos sin una cuenta.",
    checking: "Comprobando si puedes iniciar sesión…",
    disabled: "El inicio de sesión con Google aún no está habilitado.",
    unreachable: "El inicio de sesión no está disponible en este momento. Puedes seguir consultando los recursos.",
    session: "Comprobando tu sesión…",
    signedIn: "Has iniciado sesión.",
    signOut: "Cerrar sesión",
    signIn: "Continuar con Google",
    error: "No se pudo completar la solicitud. Inténtalo de nuevo.",
  },
} as const;

type SignInCopy = (typeof signInCopy)[SignInLocale];

function SignInActions({ copy }: { copy: SignInCopy }) {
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

  if (status === "loading") return <p role="status">{copy.session}</p>;

  return (
    <div className="sign-in-actions">
      {status === "authenticated" && <p role="status">{copy.signedIn}</p>}
      <button type="button" onClick={changeSession} disabled={pending}>
        {status === "authenticated" ? copy.signOut : copy.signIn}
      </button>
      {failed && <p role="alert">{copy.error}</p>}
    </div>
  );
}

export default function SignIn({ locale = "en" }: { locale?: SignInLocale }) {
  const copy = signInCopy[locale];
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
      <h2 id={title}>{copy.title}</h2>
      <p>{copy.description}</p>
      {availability === "checking" && <p role="status">{copy.checking}</p>}
      {availability === "disabled" && <p role="status">{copy.disabled}</p>}
      {availability === "unreachable" && <p role="status">{copy.unreachable}</p>}
      {availability === "ready" && (
        <SessionProvider refetchOnWindowFocus>
          <SignInActions copy={copy} />
        </SessionProvider>
      )}
    </section>
  );
}
