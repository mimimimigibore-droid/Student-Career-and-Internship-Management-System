import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <article className="job-card">
      <div className="company-symbol">{(job.company || "C").slice(0, 1).toUpperCase()}</div>
      <div className="job-card-main">
        <div className="job-card-heading">
          <div><Link to={`/jobs/${job._id}`} className="job-title">{job.title}</Link><p className="muted">{job.company}</p></div>
          <span className="tag">{job.type}</span>
        </div>
        <div className="job-meta"><span>⌖ {job.location}</span><span>Posted {new Date(job.createdAt).toLocaleDateString()}</span></div>
      </div>
      <Link to={`/jobs/${job._id}`} className="text-link card-arrow" aria-label={`View ${job.title}`}>↗</Link>
    </article>
  );
}
