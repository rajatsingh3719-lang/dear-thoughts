import { useState, useEffect } from "react";
import "../styles/App.css";

function Diary() {
  const [date, setDate] = useState("");
  const [entry, setEntry] = useState("");

  const saveEntry = () => {
    if (!date || !entry) {
      alert("Please select a date and write something.");
      return;
    }
    try {
      localStorage.setItem(date, entry);
      console.log(`saved diary entry for ${date}`);
      alert("Entry saved successfully!");
      setEntry("");
      setDate("");
    } catch (err) {
      console.error("localStorage write failed", err);
      alert("Could not save entry – see console for details.");
    }
  };

  const viewEntry = () => {
    const saved = localStorage.getItem(date);
    setEntry(saved || "");
  };

  // automatically pull whatever is stored when the date changes
  useEffect(() => {
    if (!date) return;
    const saved = localStorage.getItem(date);
    setEntry(saved || "");
  }, [date]);

  const logout = () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "/";
  };

  return (
  <div className="workspace">
    <div className="editor-section">
      <h1>Today’s Thoughts</h1>
<p className="editor-subtitle">
  Write freely. This space is only yours.
</p>

      <input
        className="editor-date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <textarea
        className="editor-text"
        placeholder="Start writing… let your thoughts flow."
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
      />

      <div className="editor-actions">
        <button className="fab save" onClick={saveEntry}>💾</button>
        <button className="fab view" onClick={viewEntry}>📖</button>
        <button className="fab logout" onClick={logout}>🚪</button>
      </div>
    </div>
  </div>
);
}
export default Diary;
