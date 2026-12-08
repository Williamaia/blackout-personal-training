"use client";

import { AppleMark, FacebookMark, GoogleMark } from "@/components/auth/brand-icons";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { asClaim, loginErrorFromClaim } from "@/lib/auth/claim";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import type { Provider } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 8;

const ERRORS: Record<string, string> = {
  unauthorized: "Este e-mail não tem acesso ao BLACKOUT.",
  oauth: "Não foi possível entrar. Tente de novo.",
  config: "Login ainda não está configurado neste ambiente.",
  confirm: "Confirme o e-mail pelo link que enviamos. Depois volte para entrar.",
};

type Mode = "signin" | "signup";
type Busy = "signin" | "signup" | Provider | null;

type LoginViewProps = {
  errorCode?: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  oauthEnabled: boolean;
};

export function LoginView({
  errorCode,
  supabaseUrl,
  supabaseAnonKey,
  oauthEnabled,
}: LoginViewProps) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState<Busy>(null);
  const [pendingConfirm, setPendingConfirm] = useState(false);
  const [error, setError] = useState<string | null>(ERRORS[errorCode ?? ""] ?? null);
  const configured = Boolean(supabaseUrl && supabaseAnonKey);

  function validateEmailPassword(forSignup: boolean) {
    const normalized = email.trim().toLowerCase();
    if (!EMAIL_RE.test(normalized)) return "Informe um e-mail válido.";
    if (password.length < MIN_PASSWORD) {
      return `A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`;
    }
    if (forSignup && password !== confirmPassword) return "As senhas não coincidem.";
    return null;
  }

  async function onSignIn(event: FormEvent) {
    event.preventDefault();
    if (!configured || busy) return;
    const invalid = validateEmailPassword(false);
    if (invalid) {
      setError(invalid);
      return;
    }
    setBusy("signin");
    setError(null);
    setPendingConfirm(false);
    try {
      const supabase = createBrowserSupabase(supabaseUrl, supabaseAnonKey);
      const { error: signError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });
      if (signError) {
        const message = signError.message.toLowerCase();
        if (message.includes("email not confirmed") || message.includes("not confirmed")) {
          setPendingConfirm(true);
          setError(ERRORS.confirm);
        } else if (message.includes("invalid login")) {
          setError("E-mail ou senha incorretos.");
        } else {
          setError(signError.message || ERRORS.oauth);
        }
        return;
      }
      const claimed = asClaim((await supabase.rpc("claim_profile")).data);
      if (!claimed.ok) {
        await supabase.auth.signOut();
        const code = loginErrorFromClaim(claimed.reason);
        if (code === "confirm") setPendingConfirm(true);
        setError(ERRORS[code] ?? ERRORS.unauthorized);
        return;
      }
      router.replace("/");
      router.refresh();
    } catch {
      setError(ERRORS.oauth);
    } finally {
      setBusy(null);
    }
  }

  async function onSignUp(event: FormEvent) {
    event.preventDefault();
    if (!configured || busy) return;
    const invalid = validateEmailPassword(true);
    if (invalid) {
      setError(invalid);
      return;
    }
    setBusy("signup");
    setError(null);
    setPendingConfirm(false);
    try {
      const supabase = createBrowserSupabase(supabaseUrl, supabaseAnonKey);
      const { data, error: signError } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (signError) {
        setError(signError.message || "Não foi possível criar a conta.");
        return;
      }
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        setError("Este e-mail já está cadastrado. Entre ou confirme o e-mail.");
        return;
      }
      if (data.session) {
        const claimed = asClaim((await supabase.rpc("claim_profile")).data);
        if (!claimed.ok) {
          await supabase.auth.signOut();
          const code = loginErrorFromClaim(claimed.reason);
          if (code === "confirm") {
            setPendingConfirm(true);
            setError(ERRORS.confirm);
            return;
          }
          setError(ERRORS[code] ?? ERRORS.unauthorized);
          return;
        }
        router.replace("/");
        router.refresh();
        return;
      }
      setPendingConfirm(true);
      setError(null);
    } catch {
      setError("Não foi possível criar a conta.");
    } finally {
      setBusy(null);
    }
  }

  async function signInOAuth(provider: Provider) {
    if (!configured || !oauthEnabled || busy) return;
    setBusy(provider);
    setError(null);
    try {
      const supabase = createBrowserSupabase(supabaseUrl, supabaseAnonKey);
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams:
            provider === "google"
              ? { access_type: "offline", prompt: "consent" }
              : undefined,
        },
      });
      if (oauthError) {
        setError(oauthError.message || ERRORS.oauth);
        setBusy(null);
      }
    } catch {
      setError(ERRORS.oauth);
      setBusy(null);
    }
  }

  return (
    <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-6 py-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(227,38,54,0.22),_transparent_62%)]" />
      <header className="relative space-y-3">
        <p className="text-[11px] font-display uppercase tracking-[0.32em] text-accent">Acesso</p>
        <h1 aria-label="BLACKOUT" className="font-brand text-5xl leading-none tracking-tight sm:text-6xl">
          BLACK<span className="text-accent">OUT</span>
        </h1>
        <p className="text-sm uppercase tracking-[0.22em] text-muted">
          Train hard. Track everything.
        </p>
      </header>

      <div className="relative mt-10 space-y-4">
        {error || !configured ? (
          <p className="rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent" role="alert">
            {error || ERRORS.config}
          </p>
        ) : null}

        {pendingConfirm && !error ? (
          <p className="rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-white" role="status">
            {ERRORS.confirm}
          </p>
        ) : null}

        <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-surface p-1">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setPendingConfirm(false);
            }}
            className={
              mode === "signin"
                ? "h-10 rounded-xl bg-accent text-xs font-display uppercase tracking-[0.16em] text-white"
                : "h-10 rounded-xl text-xs font-display uppercase tracking-[0.16em] text-muted"
            }
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setPendingConfirm(false);
            }}
            className={
              mode === "signup"
                ? "h-10 rounded-xl bg-accent text-xs font-display uppercase tracking-[0.16em] text-white"
                : "h-10 rounded-xl text-xs font-display uppercase tracking-[0.16em] text-muted"
            }
          >
            Criar conta
          </button>
        </div>

        <form className="space-y-3" onSubmit={mode === "signup" ? onSignUp : onSignIn}>
          <Field label="E-mail">
            <Input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="voce@email.com"
              required
            />
          </Field>
          <Field label="Senha">
            <Input
              type="password"
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={`Mínimo ${MIN_PASSWORD} caracteres`}
              required
              minLength={MIN_PASSWORD}
            />
          </Field>
          {mode === "signup" ? (
            <Field label="Confirmar senha">
              <Input
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
                minLength={MIN_PASSWORD}
              />
            </Field>
          ) : null}
          <Button
            type="submit"
            size="xl"
            className="w-full"
            disabled={!configured || Boolean(busy)}
          >
            {busy === "signin" || busy === "signup"
              ? "Aguarde…"
              : mode === "signup"
                ? "Criar conta"
                : "Entrar"}
          </Button>
        </form>

        {oauthEnabled ? (
          <div className="space-y-3 pt-2">
            <p className="text-center text-[11px] font-display uppercase tracking-[0.18em] text-muted">
              ou continue com
            </p>
            <OAuthButton
              label="Continuar com Google"
              disabled={!configured || Boolean(busy)}
              loading={busy === "google"}
              onClick={() => void signInOAuth("google")}
              className="bg-white text-[#1f1f1f] hover:bg-zinc-100"
              icon={<GoogleMark className="h-5 w-5" />}
            />
            <OAuthButton
              label="Continuar com Facebook"
              disabled={!configured || Boolean(busy)}
              loading={busy === "facebook"}
              onClick={() => void signInOAuth("facebook")}
              className="bg-[#1877F2] text-white hover:bg-[#166fe0]"
              icon={<FacebookMark className="h-5 w-5 text-white" />}
            />
            <OAuthButton
              label="Continuar com Apple"
              disabled={!configured || Boolean(busy)}
              loading={busy === "apple"}
              onClick={() => void signInOAuth("apple")}
              className="bg-white text-black hover:bg-zinc-100"
              icon={<AppleMark className="h-5 w-5 text-black" />}
            />
          </div>
        ) : null}
      </div>

      <p className="relative mt-8 text-center text-xs leading-5 text-muted">
        Só entra quem está na lista de convite. Use o e-mail autorizado e confirme pelo link.
      </p>
    </main>
  );
}

function OAuthButton({
  label,
  icon,
  onClick,
  disabled,
  loading,
  className,
}: {
  label: string;
  icon: ReactNode;
  onClick: () => void;
  disabled: boolean;
  loading: boolean;
  className: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex h-14 w-full items-center justify-center gap-3 rounded-2xl text-sm font-medium transition disabled:pointer-events-none disabled:opacity-40 ${className}`}
    >
      {icon}
      {loading ? "Abrindo…" : label}
    </button>
  );
}
