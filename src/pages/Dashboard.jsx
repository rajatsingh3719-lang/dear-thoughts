import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Diary from "./Diary";
import "../styles/Dashboard.css";

function Dashboard() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="dashboard">
      <Sidebar mobileOpen={showMenu} closeMenu={() => setShowMenu(false)} />

      <div className="dashboard-main">
        <Topbar onMenuClick={() => setShowMenu(true)} />

        <div className="workspace-wrapper">
          <Diary />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
