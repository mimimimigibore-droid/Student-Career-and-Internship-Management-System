import Sidebar from "../components/Sidebar.jsx";
export default function StudentLayout({ children }) {
  return <div className="container dashboard-layout"><Sidebar links={[["Overview", "/student", "⌂"], ["My applications", "/applications", "▣"], ["My profile", "/profile", "◉"]]}/><section className="dashboard-main">{children}</section></div>;
}
