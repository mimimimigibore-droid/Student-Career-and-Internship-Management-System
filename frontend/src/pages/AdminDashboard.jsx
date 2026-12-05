import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Loading from "../components/Loading.jsx";
import { request } from "../services/api.js";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([request("/users/dashboard"), request("/users")])
      .then(([summary, directory]) => { setStats(summary.stats); setUsers(directory.users); })
      .catch((e) => setError(e.message));
  }, []);
  return <div className="container dashboard-layout"><Sidebar links={[["Overview", "/admin", "⌂"]]}/><section className="dashboard-main"><span className="eyebrow">ADMINISTRATION</span><h1>System overview</h1><p className="muted">A quick pulse on the Pathway community.</p>{error && <p className="notice notice-error">{error}</p>}{!stats ? <Loading /> : <div className="stats-grid"><div className="stat-card"><span>Registered members</span><strong>{stats.users}</strong></div><div className="stat-card"><span>Published roles</span><strong>{stats.jobs}</strong></div><div className="stat-card"><span>Applications</span><strong>{stats.applications}</strong></div></div>}<div className="section-heading dashboard-heading"><div><h2>Recent members</h2><p>Latest accounts in your system.</p></div></div><div className="admin-users">{users.map((person) => <div className="admin-user-row" key={person._id}><div className="company-symbol">{person.name.slice(0, 1).toUpperCase()}</div><div><strong>{person.name}</strong><span>{person.email}</span></div><span className="tag">{person.role}</span></div>)}</div></section></div>;
}
