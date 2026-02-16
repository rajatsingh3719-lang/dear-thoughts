import React, { useState, useEffect } from "react";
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
    try {
      localStorage.setItem(date, entry);
      console.log(`saved entry for ${date}`);
      setMessage("Diary entry saved successfully!");
      // clear the form so the user gets immediate feedback
      setEntry("");
      setDate("");
    } catch (err) {
      console.error("could not write to localStorage", err);
      setMessage("Failed to save entry – check console.");
    }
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

  // whenever the user picks a different date we pull any stored text
  useEffect(() => {
    if (!date) return;
    const saved = localStorage.getItem(date);
    if (saved) {
      setEntry(saved);
      setMessage("Loaded saved entry for selected date.");
    } else {
      // clear any old content so the textarea doesn't show stale text
      setEntry("");
      setMessage("");
    }
  }, [date]);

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
