import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Loading from "../components/Loading.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { request } from "../services/api.js";
import { getMyJobs } from "../services/jobService.js";

export default function EmployerDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([getMyJobs(), request("/users/dashboard")])
      .then(([jobData, summary]) => { setJobs(jobData.jobs); setStats(summary.stats); })
      .catch((e) => setError(e.message));
  }, []);
  return <div className="container dashboard-layout"><Sidebar links={[["Overview", "/employer", "⌂"], ["Post a role", "/jobs/new", "+"], ["Company profile", "/profile", "◉"]]}/><section className="dashboard-main"><span className="eyebrow">EMPLOYER SPACE</span><h1>Welcome, {user.company || user.name}.</h1><p className="muted">Find someone great to grow with your team.</p><Link className="button button-primary dashboard-cta" to="/jobs/new">+ Post a new role</Link>{error && <p className="notice notice-error">{error}</p>}{!stats ? <Loading /> : <div className="stats-grid"><div className="stat-card"><span>Open roles</span><strong>{stats.openJobs}</strong><small>Currently accepting applications.</small></div><div className="stat-card"><span>Applications received</span><strong>{stats.applications}</strong><small>Take a look at your growing talent pool.</small></div></div>}<div className="section-heading dashboard-heading"><div><h2>Your roles</h2><p>Manage openings and review applicants.</p></div></div>{jobs.length ? <div className="employer-job-list">{jobs.map((job) => <article className="employer-job-row" key={job._id}><div><strong>{job.title}</strong><p>{job.location} · {job.type}</p></div><span className={`status-pill status-${job.status}`}>{job.status}</span><Link className="text-link" to={`/jobs/${job._id}/applicants`}>Applicants →</Link></article>)}</div> : stats && <div className="empty-state"><h3>Your first role starts here</h3><p>Post an opportunity and meet your next great teammate.</p><Link to="/jobs/new" className="text-link">Post a role →</Link></div>}</section></div>;
}
