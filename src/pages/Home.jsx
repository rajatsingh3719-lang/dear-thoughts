import { useState } from "react";
import Header from "../components/Header";
import DiaryForm from "../components/DiaryForm";
import DiaryViewer from "../components/DiaryViewer";

function Home() {
  const [date, setDate] = useState("");
  const [entry, setEntry] = useState("");
  const [message, setMessage] = useState("");

  const saveEntry = () => {
    if (!date || !entry) {
      setMessage("Please select a date and write something.");
      return;
    }
    localStorage.setItem(date, entry);
    setMessage("Diary entry saved successfully!");
    setEntry("");
  };

  const loadEntry = () => {
    const saved = localStorage.getItem(date);
    if (saved) {
      setEntry(saved);
      setMessage("Entry loaded.");
    } else {
      setEntry("");
      setMessage("No entry found for this date.");
    }
  };

  return (
    <div className="container">
      <Header />
      <DiaryForm
        date={date}
        setDate={setDate}
        entry={entry}
        setEntry={setEntry}
        saveEntry={saveEntry}
      />
      <DiaryViewer loadEntry={loadEntry} />
      <p className="message">{message}</p>
    </div>
  );
}

export default Home;
