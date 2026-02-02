function Sidebar({ mobileOpen, closeMenu, setActiveSection }) {
  return (
    <div className={`sidebar ${mobileOpen ? "open" : ""}`}>
      <h2 className="logo">📝 Dear Thoughts</h2>

      <button className="side-btn" onClick={() => setActiveSection('entries')}>
        📖 My Entries
      </button>
      <button className="side-btn" onClick={() => setActiveSection('calendar')}>
        📅 Calendar
      </button>
      <button className="side-btn" onClick={() => setActiveSection('diary')}>
        ➕ New Entry
      </button>

      <button className="side-btn close-btn" onClick={closeMenu}>
        ✖ Close
      </button>
    </div>
  );
}

export default Sidebar;
