import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link to="/" className="brand brand-footer"><span className="brand-mark">path</span>way</Link>
        <span>Helping students take the next step in their careers.</span>
        <span>© {new Date().getFullYear()} Pathway</span>
      </div>
    </footer>
  );
}
