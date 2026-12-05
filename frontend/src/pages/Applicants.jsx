import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Loading from "../components/Loading.jsx";
import { getApplicants, updateApplicationStatus } from "../services/applicationService.js";
import { request } from "../services/api.js";

const statuses = ["submitted", "reviewing", "interview", "rejected", "accepted"];

export default function Applicants() {
  const { id } = useParams();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => { getApplicants(id).then((data) => setApplications(data.applications)).catch((e) => setError(e.message)).finally(() => setLoading(false)); }, [id]);
  async function changeStatus(applicationId, status) {
    setError("");
    try { const data = await updateApplicationStatus(applicationId, status); setApplications((current) => current.map((item) => item._id === applicationId ? data.application : item)); }
    catch (e) { setError(e.message); }
  }
  async function downloadResume(applicationId) {
    setError("");
    try {
      const token = localStorage.getItem("career-token");
      const base = import.meta.env.VITE_API_URL || "/api";
      const response = await fetch(`${base}/applications/${applicationId}/resume`, { headers: { Authorization: `Bearer ${token}` } });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || "Could not download this resume.");
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "resume.pdf";
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (e) { setError(e.message); }
  }
  return <div className="container dashboard-layout"><Sidebar links={[["Overview", "/employer", "⌂"], ["Post a role", "/jobs/new", "+"], ["Company profile", "/profile", "◉"]]}/><section className="dashboard-main"><Link to="/employer" className="back-link">← Employer dashboard</Link><span className="eyebrow">YOUR TALENT POOL</span><h1>Applicants</h1><p className="muted">Meet the students interested in this opportunity.</p>{error && <p className="notice notice-error">{error}</p>}{loading ? <Loading /> : applications.length ? <div className="applicant-list">{applications.map((application) => <article className="panel applicant-card" key={application._id}><div className="applicant-heading"><div className="company-symbol">{application.student?.name?.slice(0, 1) || "S"}</div><div><h3>{application.student?.name}</h3><p>{application.student?.university || "University not listed"}{application.student?.major ? ` · ${application.student.major}` : ""}</p><small>{application.student?.email} · Applied {new Date(application.createdAt).toLocaleDateString()}</small></div><select aria-label={`Update status for ${application.student?.name}`} value={application.status} onChange={(e) => changeStatus(application._id, e.target.value)}>{statuses.map((status) => <option key={status} value={status}>{status[0].toUpperCase() + status.slice(1)}</option>)}</select></div>{application.student?.skills?.length > 0 && <div className="skill-tags">{application.student.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>}{application.coverLetter && <p className="body-copy applicant-letter">{application.coverLetter}</p>}{application.resume && <button className="text-link resume-link" onClick={() => downloadResume(application._id)}>Download resume (PDF) ↗</button>}</article>)}</div> : <div className="empty-state"><h3>No applications yet</h3><p>Applicants will appear here when students apply.</p></div>}</section></div>;
}
