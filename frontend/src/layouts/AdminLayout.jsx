import Sidebar from "../components/Sidebar.jsx";
export default function AdminLayout({ children }) {
  return <div className="container dashboard-layout"><Sidebar links={[["Overview", "/admin", "⌂"]]}/><section className="dashboard-main">{children}</section></div>;
}
