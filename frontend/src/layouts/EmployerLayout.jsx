import Sidebar from "../components/Sidebar.jsx";
export default function EmployerLayout({ children }) {
  return <div className="container dashboard-layout"><Sidebar links={[["Overview", "/employer", "⌂"], ["Post a role", "/jobs/new", "+"], ["Company profile", "/profile", "◉"]]}/><section className="dashboard-main">{children}</section></div>;
}
