import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { signIn, user } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/dashboard" replace />;
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError("");
    try { await signIn(values); navigate("/dashboard"); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  return <section className="auth-section"><div className="auth-card"><Link to="/" className="brand auth-brand"><span className="brand-mark">path</span>way</Link><span className="eyebrow">WELCOME BACK</span><h1>Good to see you.</h1><p className="muted">Sign in to pick up where you left off.</p><form onSubmit={submit} className="form-stack"><label className="field-label">Email address<input type="email" required autoComplete="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} placeholder="you@example.com" /></label><label className="field-label">Password<input type="password" required autoComplete="current-password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} placeholder="Your password" /></label>{error && <p className="notice notice-error">{error}</p>}<button className="button button-primary button-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button></form><p className="auth-switch">New to Pathway? <Link to="/register">Create an account</Link></p></div></section>;
}
