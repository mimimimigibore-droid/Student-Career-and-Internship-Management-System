import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import { roleKeywordSuggestions } from "../data/suggestions.js";
import { createJob } from "../services/jobService.js";

export default function PostJob() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    title: "",
    company: "",
    location: "",
    type: "Internship",
    description: "",
    requirements: "",
    deadline: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await createJob({
        ...values,
        requirements: values.requirements
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        deadline: values.deadline || undefined,
      });
      navigate("/employer");
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container dashboard-layout">
      <Sidebar
        links={[
          ["Overview", "/employer", "⌂"],
          ["Post a role", "/jobs/new", "+"],
          ["Company profile", "/profile", "◉"],
        ]}
      />
      <section className="dashboard-main">
        <span className="eyebrow">MEET YOUR NEXT TEAMMATE</span>
        <h1>Post an opportunity.</h1>
        <p className="muted">
          Give students the details they need to picture themselves on your team.
        </p>
        <form className="panel profile-form" onSubmit={submit}>
          <div className="form-two-col">
            <label className="field-label">
              Role title
              <input
                required
                maxLength="160"
                list="role-title-suggestions"
                value={values.title}
                onChange={(event) => setValues({ ...values, title: event.target.value })}
                placeholder="e.g. Product Design Intern"
              />
              <datalist id="role-title-suggestions">
                {roleKeywordSuggestions.map((suggestion) => (
                  <option key={suggestion} value={suggestion} />
                ))}
              </datalist>
            </label>
            <label className="field-label">
              Company
              <input
                required
                maxLength="160"
                value={values.company}
                onChange={(event) => setValues({ ...values, company: event.target.value })}
                placeholder="Company name"
              />
            </label>
          </div>
          <div className="form-two-col">
            <label className="field-label">
              Location
              <input
                required
                maxLength="160"
                value={values.location}
                onChange={(event) => setValues({ ...values, location: event.target.value })}
                placeholder="City, State or Remote"
              />
            </label>
            <label className="field-label">
              Role type
              <select
                value={values.type}
                onChange={(event) => setValues({ ...values, type: event.target.value })}
              >
                <option>Internship</option>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Co-op</option>
              </select>
            </label>
          </div>
          <label className="field-label">
            About the role
            <textarea
              required
              rows="7"
              maxLength="10000"
              value={values.description}
              onChange={(event) => setValues({ ...values, description: event.target.value })}
              placeholder="What will this person work on? What will they learn?"
            />
          </label>
          <label className="field-label">
            Requirements <span className="optional">One per line</span>
            <textarea
              rows="4"
              value={values.requirements}
              onChange={(event) => setValues({ ...values, requirements: event.target.value })}
              placeholder={"Curiosity and a willingness to learn\nStrong communication skills"}
            />
          </label>
          <label className="field-label">
            Application deadline <span className="optional">Optional</span>
            <input
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              value={values.deadline}
              onChange={(event) => setValues({ ...values, deadline: event.target.value })}
            />
          </label>
          {error && <p className="notice notice-error">{error}</p>}
          <div className="form-actions">
            <button className="button button-primary" disabled={busy}>
              {busy ? "Publishing…" : "Publish role"}
            </button>
            <button
              type="button"
              className="button button-outline"
              onClick={() => navigate("/employer")}
            >
              Cancel
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
