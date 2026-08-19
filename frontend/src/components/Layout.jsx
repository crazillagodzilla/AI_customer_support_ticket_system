import Navbar from "./Navbar";
import "../styles/layout.css";
import "../styles/dashboard.css";
import "../styles/feedback.css";

function Layout({ children }) {
  return (
    <div className="layout">
      <Navbar />
      <main className="layout-main">
        {children}
      </main>
    </div>
  );
}

export default Layout;
