import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  function logout() {
    signOut();
    navigate("/");
  }
  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link to="/" className="brand"><span className="brand-mark">path</span>way</Link>
        <div className="nav-links">
          <NavLink to="/jobs">Find opportunities</NavLink>
          {user && <NavLink to="/dashboard">Dashboard</NavLink>}
          {user && <NavLink to="/profile">Profile</NavLink>}
        </div>
        <div className="nav-actions">
          {user ? (
            <>
              <span className="welcome-name">Hi, {user.name.split(" ")[0]}</span>
              <button className="button button-outline button-small" onClick={logout}>Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-link">Log in</Link>
              <Link to="/register" className="button button-primary button-small">Get started</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
