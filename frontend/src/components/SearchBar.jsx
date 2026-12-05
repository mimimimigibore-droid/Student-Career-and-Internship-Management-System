import { roleKeywordSuggestions } from "../data/suggestions.js";

export default function SearchBar({ value, onChange, onSubmit, placeholder = "Role, company, or keyword" }) {
  return (
    <form className="search-bar" onSubmit={onSubmit}>
      <span className="search-icon" aria-hidden="true">⌕</span>
      <input value={value} onChange={onChange} placeholder={placeholder} aria-label="Search jobs" list="role-keyword-suggestions" />
      <datalist id="role-keyword-suggestions">
        {roleKeywordSuggestions.map((suggestion) => <option key={suggestion} value={suggestion} />)}
      </datalist>
      <button className="button button-dark" type="submit">Search roles</button>
    </form>
  );
}
