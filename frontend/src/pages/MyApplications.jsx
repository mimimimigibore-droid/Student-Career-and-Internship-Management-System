import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Loading from "../components/Loading.jsx";
import { getMyApplications } from "../services/applicationService.js";

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => { getMyApplications().then((data) => setApplications(data.applications)).catch((e) => setError(e.message)).finally(() => setLoading(false)); }, []);
  return <div className="container dashboard-layout"><Sidebar links={[["Overview", "/student", "⌂"], ["My applications", "/applications", "▣"], ["My profile", "/profile", "◉"]]}/><section className="dashboard-main"><span className="eyebrow">KEEP TRACK</span><h1>My applications</h1><p className="muted">The next step is closer than it feels.</p>{error && <p className="notice notice-error">{error}</p>}{loading ? <Loading /> : applications.length ? <div className="application-list">{applications.map((application) => <article className="application-row" key={application._id}><div className="company-symbol">{application.job?.company?.slice(0, 1) || "?"}</div><div className="application-info"><strong>{application.job?.title || "Unavailable position"}</strong><span>{application.job?.company} · {application.job?.location}</span><small>Applied {new Date(application.createdAt).toLocaleDateString()}</small></div><span className={`status-pill status-${application.status}`}>{application.status}</span></article>)}</div> : <div className="empty-state"><h3>Your next opportunity is out there</h3><p>You haven’t applied to any roles yet.</p><a className="button button-primary" href="/jobs">Explore opportunities</a></div>}</section></div>;
}
