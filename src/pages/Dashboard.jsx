// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { FaFire, FaLightbulb, FaBookOpen } from 'react-icons/fa';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch entries when the component loads
  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          setLoading(false);
          return;
        }

        const q = query(
          collection(db, 'entries'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );

        const querySnapshot = await getDocs(q);
        const entriesList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setEntries(entriesList);
      } catch (error) {
        console.error('Error fetching entries:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEntries();
  }, []);

  const handleReadEntry = (id) => navigate(`/entry/${id}`);
  const handleNewEntry = () => navigate('/new');

  const total = entries.length;
  const lastEntry = entries[0];

  const formatDate = (ts) => {
    if (!ts) return '—';
    // Support Firestore Timestamp or Date or plain object
    const d = ts.toDate ? ts.toDate() : (ts instanceof Date ? ts : new Date(ts.seconds ? ts.seconds * 1000 : ts));
    return d.toLocaleDateString();
  };

  const avgWords = entries.length
    ? Math.round(entries.reduce((acc, e) => acc + ((e.content || '').split(/\s+/).filter(Boolean).length), 0) / entries.length)
    : 0;

  return (
    <div className="dashboard-container">
      <div className="hero-card">
        <div className="hero-text">
          <h1>Welcome back</h1>
          <p>Capture moments, track growth, and re-discover memories.</p>
        </div>

        <div className="hero-stats">
          <div className="stat-pill">
            <div className="icon-box blue"><FaBookOpen /></div>
            <div>
              <h3>{total}</h3>
              <span>Memories</span>
            </div>
          </div>

          <div className="stat-pill">
            <div className="icon-box orange"><FaFire /></div>
            <div>
              <h3>{avgWords}</h3>
              <span>Avg words</span>
            </div>
          </div>

          <div className="stat-pill">
            <div className="icon-box yellow"><FaLightbulb /></div>
            <div>
              <h3>{formatDate(lastEntry?.createdAt)}</h3>
              <span>Last memory</span>
            </div>
          </div>
        </div>
      </div>

      <h2 className="section-title">Recent memories</h2>

      {loading ? (
        <div className="loading">Loading your memories…</div>
      ) : (
        <div className="entries-grid">
          {entries.length > 0 ? (
            entries.map((entry) => (
              <div
                key={entry.id}
                className="entry-card"
                onClick={() => handleReadEntry(entry.id)}
              >
                <div className="card-header">
                  <div className="card-title">{entry.title || 'Untitled'}</div>
                  <div className="card-date">{formatDate(entry.createdAt)}</div>
                </div>

                <div className="entry-preview">
                  {(entry.content || '').slice(0, 200)}{(entry.content || '').length > 200 ? '...' : ''}
                </div>

                <button
                  className="read-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleReadEntry(entry.id);
                  }}
                >
                  Read
                </button>
              </div>
            ))
          ) : (
            <div className="no-data-message">
              <p>No memories found yet. Start writing!</p>
              <button className="read-btn" onClick={handleNewEntry}>Write your first memory</button>
            </div>
          )}

          <div className="entry-card add-new" onClick={handleNewEntry}>
            <span>+</span>
            <p>Write a new memory</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;