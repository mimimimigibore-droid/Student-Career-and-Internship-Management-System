import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { ethiopianUniversities } from "../data/suggestions.js";

export default function Register() {
  const { signUp, user } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "", role: "student", university: "", company: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/dashboard" replace />;
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError("");
    try { await signUp(values); navigate("/dashboard"); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  return <section className="auth-section"><div className="auth-card auth-card-wide"><Link to="/" className="brand auth-brand"><span className="brand-mark">path</span>way</Link><span className="eyebrow">YOUR NEXT CHAPTER</span><h1>Let’s get you started.</h1><p className="muted">Create an account to explore what’s next.</p><form onSubmit={submit} className="form-stack"><label className="field-label">I’m here as<select value={values.role} onChange={(e) => setValues({ ...values, role: e.target.value })}><option value="student">A student looking for opportunities</option><option value="employer">An employer hiring early talent</option></select></label><label className="field-label">Full name<input required maxLength="100" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} placeholder="Your name" /></label><label className="field-label">Email address<input type="email" required autoComplete="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} placeholder="you@example.com" /></label>{values.role === "student" ? <label className="field-label">University name <span className="optional">Optional · start typing to see suggestions</span><input maxLength="120" list="ethiopian-universities" value={values.university} onChange={(e) => setValues({ ...values, university: e.target.value })} placeholder="Search Ethiopian universities" /><datalist id="ethiopian-universities">{ethiopianUniversities.map((university) => <option key={university} value={university} />)}</datalist></label> : <label className="field-label">Company <span className="optional">Optional</span><input maxLength="160" value={values.company} onChange={(e) => setValues({ ...values, company: e.target.value })} placeholder="Your company" /></label>}<label className="field-label">Password <span className="optional">At least 8 characters</span><input type="password" required minLength="8" autoComplete="new-password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} placeholder="Create a password" /></label>{error && <p className="notice notice-error">{error}</p>}<button className="button button-primary button-full" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button></form><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></div></section>;
}
