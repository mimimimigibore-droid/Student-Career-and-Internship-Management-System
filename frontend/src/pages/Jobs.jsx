import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import JobCard from "../components/JobCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Loading from "../components/Loading.jsx";
import { getJobs } from "../services/jobService.js";

export default function Jobs() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function loadJobs(term = search) {
    setLoading(true); setError("");
    try { const data = await getJobs(term); setJobs(data.jobs); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { loadJobs(params.get("search") || ""); }, []);
  return <section className="container page-section"><div className="page-intro"><span className="eyebrow">YOUR NEXT MOVE</span><h1>Find your opportunity.</h1><p>Internships and early-career roles from teams ready to help you grow.</p></div><SearchBar value={search} onChange={(e) => setSearch(e.target.value)} onSubmit={(e) => { e.preventDefault(); setParams(search ? { search } : {}); loadJobs(search); }} /><div className="results-heading"><h2>{search ? `Results for “${search}”` : "Open opportunities"}</h2><span>{jobs.length} {jobs.length === 1 ? "role" : "roles"}</span></div>{error ? <p className="notice notice-error">{error}</p> : loading ? <Loading /> : jobs.length ? <div className="job-list">{jobs.map((job) => <JobCard key={job._id} job={job} />)}</div> : <div className="empty-state"><span className="empty-icon">⌕</span><h3>No matching roles just yet</h3><p>Try a different search or check back soon for new opportunities.</p></div>}</section>;
}
