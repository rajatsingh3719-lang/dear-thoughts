function Sidebar({ mobileOpen, closeMenu }) {
  return (
    <div className={`sidebar ${mobileOpen ? "open" : ""}`}>
      <h2 className="logo">📝 Dear Thoughts</h2>

      <button className="side-btn">📖 My Entries</button>
      <button className="side-btn">📅 Calendar</button>
      <button className="side-btn">➕ New Entry</button>

      <button className="side-btn close-btn" onClick={closeMenu}>
        ✖ Close
      </button>
    </div>
  );
}

export default Sidebar;
