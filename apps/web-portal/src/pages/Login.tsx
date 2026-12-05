import { useState } from "react";
import type { FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ROLE_HOME_ROUTE, useAuth } from "@generick/shared";

export default function Login() {
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) {
    return <Navigate to={ROLE_HOME_ROUTE[user.role]} replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const result = await login(email.trim(), password);
      if (result.success && result.role) {
        navigate(ROLE_HOME_ROUTE[result.role], { replace: true });
      } else {
        setError(result.error ?? "Sign-in failed. Please try again.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-app px-6 py-10 text-ink">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-line bg-white p-7 shadow-sm"
        noValidate
      >
        <div className="font-mono text-[11.5px] font-semibold uppercase tracking-[2px] text-primary">
          Health Monitoring Portal
        </div>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">Sign in</h1>
        <p className="mt-1 text-sm text-muted">Use your account email and password.</p>

        <label htmlFor="email" className="mt-6 block text-sm font-semibold">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 min-h-11 w-full rounded-xl border border-line bg-white px-3 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary-tint"
        />

        <label htmlFor="password" className="mt-4 block text-sm font-semibold">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 min-h-11 w-full rounded-xl border border-line bg-white px-3 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary-tint"
        />

        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-bad-tint px-3 py-2 text-sm text-bad">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting || !email || !password}
          className="mt-6 min-h-11 w-full cursor-pointer rounded-xl bg-primary px-5 text-sm font-semibold text-white transition hover:bg-primary-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}
