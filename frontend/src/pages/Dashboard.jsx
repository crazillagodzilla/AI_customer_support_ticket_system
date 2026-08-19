import UserDashboard from "./UserDashboard";
import AgentDashboard from "./AgentDashboard";
import AdminDashboard from "./AdminDashboard";

function Dashboard() {
  const role = localStorage.getItem("role");

  if (role === "ADMIN") {
    return <AdminDashboard />;
  }

  if (role === "AGENT") {
    return <AgentDashboard />;
  }

  return <UserDashboard />;
}

export default Dashboard;
