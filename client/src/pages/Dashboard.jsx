import CitizenDashboard from "./CitizenDashboard";
import AdminDashboard from "./AdminDashboard";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user?.role === "admin") {
    return <AdminDashboard />;
  }

  return <CitizenDashboard />;
}

export default Dashboard;