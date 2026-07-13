import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="menu-title">MENU</h2>

      <Link to="/">🏠 Home</Link>

      <Link to="/dashboard">💧 Dashboard</Link>

      <Link to="/history">📅 History</Link>

      <Link to="/settings">⚙️ Settings</Link>

    </div>
  );
}

export default Sidebar;