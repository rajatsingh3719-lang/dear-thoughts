import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Diary from "./Diary";
import "../styles/Dashboard.css";

function Dashboard() {
  const [showMenu, setShowMenu] = useState(false);
  const [entriesCount, setEntriesCount] = useState(0);
  const [activeSection, setActiveSection] = useState('diary');

  useEffect(() => {
    // Count entries saved as yyyy-mm-dd keys in localStorage
    let count = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (/^\d{4}-\d{2}-\d{2}$/.test(k)) count++;
    }
    setEntriesCount(count);
  }, []);

  return (
    <div className="dashboard">
      <Sidebar mobileOpen={showMenu} closeMenu={() => setShowMenu(false)} setActiveSection={setActiveSection} />

      <div className="dashboard-main">
        <Topbar onMenuClick={() => setShowMenu(true)} />

        <header className="dashboard-header">
          <div className="header-left">
            <h1>Good day,</h1>
            <h2 className="header-name">Dear Thoughts ✨</h2>
            <p className="header-sub">Your personal space to reflect and grow.</p>
          </div>

          <div className="stats">
            <div className="stat-card">
              <div className="stat-icon">📝</div>
              <div className="stat-body">
                <div className="stat-number">{entriesCount}</div>
                <div className="stat-label">Entries</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🔥</div>
              <div className="stat-body">
                <div className="stat-number">7</div>
                <div className="stat-label">Streak</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">💡</div>
              <div className="stat-body">
                <div className="stat-number">5</div>
                <div className="stat-label">Inspiration</div>
              </div>
            </div>
          </div>
        </header>

        <div className="workspace-wrapper">
          {activeSection === 'diary' && <Diary />}
          {activeSection === 'entries' && (
            <div className="workspace">
              <h1>My Entries</h1>
              <ul>
                {Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i))
                  .filter(key => /^\d{4}-\d{2}-\d{2}$/.test(key))
                  .map(key => (
                    <li key={key}>
                      <strong>{key}</strong>: {localStorage.getItem(key).slice(0, 50)}...
                    </li>
                  ))}
              </ul>
            </div>
          )}
          {activeSection === 'calendar' && (
            <div className="workspace">
              <h1>Calendar</h1>
              <p>Calendar view coming soon!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
