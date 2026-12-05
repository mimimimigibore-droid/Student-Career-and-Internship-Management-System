import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getJob } from "../services/jobService.js";
import { applyToJob } from "../services/applicationService.js";
import { useAuth } from "../context/AuthContext.jsx";
import Loading from "../components/Loading.jsx";

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [resume, setResume] = useState(null);
  const [sending, setSending] = useState(false);
  useEffect(() => { getJob(id).then((data) => setJob(data.job)).catch((e) => setError(e.message)); }, [id]);
  async function submit(e) {
    e.preventDefault(); setSending(true); setError(""); setMessage("");
    try { await applyToJob(id, coverLetter, resume); setMessage("Your application has been submitted."); }
    catch (e) { setError(e.message); }
    finally { setSending(false); }
  }
  if (error && !job) return <section className="container page-section"><p className="notice notice-error">{error}</p><Link to="/jobs" className="text-link">← Back to opportunities</Link></section>;
  if (!job) return <Loading />;
  return <section className="container page-section"><Link to="/jobs" className="back-link">← All opportunities</Link><div className="details-layout"><article className="panel job-detail-panel"><div className="detail-company"><div className="company-symbol company-symbol-large">{job.company.slice(0, 1).toUpperCase()}</div><div><span className="tag">{job.type}</span><h1>{job.title}</h1><p className="muted">{job.company} · {job.location}</p></div></div><hr /><h2>About the role</h2><p className="body-copy">{job.description}</p>{job.requirements?.length > 0 && <><h2>What you’ll bring</h2><ul className="requirements">{job.requirements.map((item, index) => <li key={index}>{item}</li>)}</ul></>}<p className="muted">Posted {new Date(job.createdAt).toLocaleDateString()}{job.deadline && ` · Apply by ${new Date(job.deadline).toLocaleDateString()}`}</p></article><aside className="panel apply-panel"><h2>Ready to take the next step?</h2><p className="muted">Send your application to {job.company}.</p>{message ? <div className="notice notice-success">{message}<p><Link to="/applications">Track your applications →</Link></p></div> : !user ? <><Link to="/login" className="button button-primary button-full">Log in to apply</Link><p className="form-note">New to Pathway? <Link to="/register">Create an account</Link></p></> : user.role !== "student" ? <p className="notice">Student accounts can apply to opportunities.</p> : <form onSubmit={submit}><label className="field-label">A note to the team <span className="optional">Optional</span><textarea rows="5" maxLength="5000" value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="Tell them why this role caught your eye…" /></label><label className="field-label">Resume <span className="optional">PDF, up to 5 MB</span><input type="file" accept="application/pdf,.pdf" onChange={(e) => setResume(e.target.files?.[0] || null)} /></label>{error && <p className="notice notice-error">{error}</p>}<button className="button button-primary button-full" disabled={sending}>{sending ? "Sending…" : "Submit application"}</button></form>}</aside></div></section>;
}
