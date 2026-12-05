import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import { getJobs } from "../services/jobService.js";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  useEffect(() => { getJobs().then((data) => setJobs(data.jobs.slice(0, 3))).catch((e) => setError(e.message)); }, []);
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE</span>
            <h1>Find work that<br />moves you <em>forward.</em></h1>
            <p>Discover internships and early-career roles built for where you are—and where you want to go.</p>
            <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} onSubmit={(e) => { e.preventDefault(); window.location.href = `/jobs?search=${encodeURIComponent(search)}`; }} />
            <div className="hero-note"><span className="avatar-stack"><i>J</i><i>M</i><i>A</i></span><span>Join students finding their first big opportunity</span></div>
          </div>
          <div className="hero-art" aria-label="Career growth illustration">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-card art-card-top"><span className="art-icon">↗</span><span><b>New opportunity</b><small>Product Design Intern</small></span><span className="art-dot" /></div>
            <div className="art-figure"><div className="figure-head" /><div className="figure-body" /><div className="figure-laptop">✦</div></div>
            <div className="art-card art-card-bottom"><span className="success-check">✓</span><span><b>Application sent</b><small>You’re on your way!</small></span></div>
            <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✦</span>
          </div>
        </div>
      </section>
      <section className="container section-block">
        <div className="section-heading"><div><span className="eyebrow">THE RIGHT FIT IS OUT THERE</span><h2>Fresh opportunities</h2><p>Explore roles from teams excited to meet you.</p></div><Link to="/jobs" className="text-link">View all roles <span>→</span></Link></div>
        {error ? <p className="notice notice-error">{error}</p> : jobs.length ? <div className="job-list">{jobs.map((job) => <JobCard key={job._id} job={job} />)}</div> : <div className="empty-state">No open jobs yet. Check back soon.</div>}
      </section>
      <section className="steps-section"><div className="container"><div className="section-heading centered"><div><span className="eyebrow">A LITTLE LESS GUESSWORK</span><h2>Your first step, made simple.</h2><p>From searching to your next opportunity, we’ve got you.</p></div></div><div className="steps-grid"><article><b className="step-number">01</b><h3>Find your direction</h3><p>Search real internships and entry-level roles that match your interests.</p></article><article><b className="step-number">02</b><h3>Show them you</h3><p>Share your profile, skills, and story with teams looking for fresh perspectives.</p></article><article><b className="step-number">03</b><h3>Take the next step</h3><p>Apply, track your progress, and start building the career you want.</p></article></div></div></section>
    </>
  );
}
