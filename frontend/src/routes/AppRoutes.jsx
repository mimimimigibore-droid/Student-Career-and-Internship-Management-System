import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import Loading from "../components/Loading.jsx";
import Home from "../pages/Home.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import Jobs from "../pages/Jobs.jsx";
import JobDetails from "../pages/JobDetails.jsx";
import StudentDashboard from "../pages/StudentDashboard.jsx";
import StudentProfile from "../pages/StudentProfile.jsx";
import MyApplications from "../pages/MyApplications.jsx";
import EmployerDashboard from "../pages/EmployerDashboard.jsx";
import PostJob from "../pages/PostJob.jsx";
import Applicants from "../pages/Applicants.jsx";
import AdminDashboard from "../pages/AdminDashboard.jsx";

function Protected({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return children;
}

function DashboardRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === "employer") return <Navigate to="/employer" replace />;
  if (user.role === "admin") return <Navigate to="/admin" replace />;
  return <Navigate to="/student" replace />;
}

export default function AppRoutes() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<DashboardRedirect />} />
          <Route path="/student" element={<Protected roles={["student"]}><StudentDashboard /></Protected>} />
          <Route path="/profile" element={<Protected><StudentProfile /></Protected>} />
          <Route path="/applications" element={<Protected roles={["student"]}><MyApplications /></Protected>} />
          <Route path="/employer" element={<Protected roles={["employer"]}><EmployerDashboard /></Protected>} />
          <Route path="/jobs/new" element={<Protected roles={["employer"]}><PostJob /></Protected>} />
          <Route path="/jobs/:id/applicants" element={<Protected roles={["employer"]}><Applicants /></Protected>} />
          <Route path="/admin" element={<Protected roles={["admin"]}><AdminDashboard /></Protected>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
