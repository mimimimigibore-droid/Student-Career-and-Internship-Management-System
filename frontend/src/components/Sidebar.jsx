import { NavLink } from "react-router-dom";

export default function Sidebar({ links }) {
  return <aside className="dashboard-sidebar">{links.map(([label, href, icon]) => <NavLink key={href} to={href} className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}><span>{icon}</span>{label}</NavLink>)}</aside>;
}
