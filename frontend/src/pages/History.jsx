import { useState, useEffect } from 'react';
import { getHistory, deleteSummary } from '../services/api';
import { useNavigate } from 'react-router-dom';

function History() {
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await getHistory();
      setSummaries(res.data.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    try {
      await deleteSummary(id);
      setSummaries(prev => prev.filter(s => s._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div style={styles.center}>Loading history...</div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Your History</h2>

      {summaries.length === 0 ? (
        <div style={styles.empty}>
          <p>No summaries yet!</p>
          <button
            style={styles.btn}
            onClick={() => navigate('/')}
          >
            Summarize a video
          </button>
        </div>
      ) : (
        <div style={styles.grid}>
          {summaries.map(s => (
            <div key={s._id} style={styles.card}>
              <h3 style={styles.cardTitle}>{s.videoTitle}</h3>
              <p style={styles.cardDate}>
                {new Date(s.createdAt).toLocaleDateString()}
              </p>
              <p style={styles.cardSummary}>
                {s.summary.slice(0, 150)}...
              </p>
              <div style={styles.cardActions}>
                
                  <a href={s.videoUrl} target="_blank" style={styles.link}>
  Watch Video
</a>
                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(s._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '2rem'
  },
  title: {
    marginBottom: '1.5rem',
    color: '#1a1a2e'
  },
  center: {
    textAlign: 'center',
    padding: '3rem',
    color: '#718096'
  },
  empty: {
    textAlign: 'center',
    padding: '3rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1.5rem'
  },
  card: {
    background: 'white',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
  },
  cardTitle: {
    margin: '0 0 0.5rem',
    color: '#1a1a2e',
    fontSize: '1rem'
  },
  cardDate: {
    color: '#a0aec0',
    fontSize: '0.85rem',
    margin: '0 0 0.75rem'
  },
  cardSummary: {
    color: '#4a5568',
    fontSize: '0.9rem',
    lineHeight: 1.6
  },
  cardActions: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '1rem',
    alignItems: 'center'
  },
  link: {
    color: '#3182ce',
    fontSize: '0.9rem'
  },
  deleteBtn: {
    background: '#fff5f5',
    color: '#e53e3e',
    border: '1px solid #fed7d7',
    borderRadius: '6px',
    padding: '0.3rem 0.75rem',
    cursor: 'pointer',
    fontSize: '0.85rem'
  },
  btn: {
    padding: '0.75rem 1.5rem',
    background: '#1a1a2e',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    marginTop: '1rem'
  }
};

export default History;







