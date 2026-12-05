import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import JobCard from "../components/JobCard.jsx";
import Loading from "../components/Loading.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { request } from "../services/api.js";
import { getJobs } from "../services/jobService.js";

export default function StudentDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([request("/users/dashboard"), getJobs()])
      .then(([summary, listings]) => { setStats(summary.stats); setJobs(listings.jobs.slice(0, 3)); })
      .catch((e) => setError(e.message));
  }, []);
  return <div className="container dashboard-layout"><Sidebar links={[["Overview", "/student", "⌂"], ["My applications", "/applications", "▣"], ["My profile", "/profile", "◉"]]}/><section className="dashboard-main"><span className="eyebrow">STUDENT SPACE</span><h1>Good things ahead, {user.name.split(" ")[0]}.</h1><p className="muted">Here’s a snapshot of your career journey.</p>{error && <p className="notice notice-error">{error}</p>}{!stats ? <Loading /> : <div className="stats-grid"><div className="stat-card"><span>Applications sent</span><strong>{stats.applications}</strong><small>Every opportunity starts somewhere.</small></div><div className="stat-card"><span>Open opportunities</span><strong>{stats.openJobs}</strong><small>Roles waiting to be discovered.</small></div></div>}<div className="section-heading dashboard-heading"><div><h2>Picked for you</h2><p>Explore a few open opportunities.</p></div><Link to="/jobs" className="text-link">Browse all →</Link></div><div className="job-list">{jobs.map((job) => <JobCard key={job._id} job={job} />)}</div></section></div>;
}
