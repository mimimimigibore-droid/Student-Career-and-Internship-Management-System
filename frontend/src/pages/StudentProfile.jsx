import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import Sidebar from "../components/Sidebar.jsx";
import { request } from "../services/api.js";
import { ethiopianUniversities } from "../data/suggestions.js";

export default function StudentProfile() {
  const { user, setUser } = useAuth();
  const [values, setValues] = useState({
    name: user.name || "", university: user.university || "", major: user.major || "",
    graduationYear: user.graduationYear || "", skills: (user.skills || []).join(", "),
    company: user.company || "", website: user.website || "", bio: user.bio || "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setMessage(""); setError("");
    const profile = {
      ...values,
      graduationYear: values.graduationYear ? Number(values.graduationYear) : undefined,
      skills: values.skills.split(",").map((skill) => skill.trim()).filter(Boolean),
    };
    try { const data = await request("/users/profile", { method: "PATCH", body: JSON.stringify(profile) }); setUser(data.user); setMessage("Your profile has been updated."); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  return <div className="container dashboard-layout"><Sidebar links={user.role === "student" ? [["Overview", "/student", "⌂"], ["My applications", "/applications", "▣"], ["My profile", "/profile", "◉"]] : [["Overview", "/employer", "⌂"], ["My profile", "/profile", "◉"]]}/><section className="dashboard-main"><span className="eyebrow">YOUR DETAILS</span><h1>Profile settings</h1><p className="muted">Help employers get to know you.</p><form className="panel profile-form" onSubmit={submit}><label className="field-label">Full name<input required maxLength="100" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })}/></label>{user.role === "student" ? <><label className="field-label">University name<input maxLength="120" list="profile-ethiopian-universities" value={values.university} onChange={(e) => setValues({ ...values, university: e.target.value })}/><datalist id="profile-ethiopian-universities">{ethiopianUniversities.map((university) => <option key={university} value={university} />)}</datalist></label><label className="field-label">Area of study<input maxLength="120" value={values.major} onChange={(e) => setValues({ ...values, major: e.target.value })}/></label><label className="field-label">Graduation year<input type="number" min="2000" max="2100" value={values.graduationYear} onChange={(e) => setValues({ ...values, graduationYear: e.target.value })}/></label><label className="field-label">Skills <span className="optional">Separate with commas</span><input value={values.skills} onChange={(e) => setValues({ ...values, skills: e.target.value })} placeholder="Research, Figma, JavaScript"/></label></> : <><label className="field-label">Company<input maxLength="160" value={values.company} onChange={(e) => setValues({ ...values, company: e.target.value })}/></label><label className="field-label">Website<input type="url" maxLength="300" value={values.website} onChange={(e) => setValues({ ...values, website: e.target.value })}/></label></>}<label className="field-label">A little about you<textarea rows="5" maxLength="2000" value={values.bio} onChange={(e) => setValues({ ...values, bio: e.target.value })}/></label>{error && <p className="notice notice-error">{error}</p>}{message && <p className="notice notice-success">{message}</p>}<button className="button button-primary" disabled={busy}>{busy ? "Saving…" : "Save profile"}</button></form></section></div>;
}
