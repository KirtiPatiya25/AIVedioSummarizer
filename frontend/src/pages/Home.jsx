import { useState } from 'react';
import { summarizeVideo } from '../services/api';

function Home() {
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('summary');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await summarizeVideo({ videoUrl });
      setResult(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>🎬 VidMind</h1>
        <p style={styles.subtitle}>Paste a YouTube URL and get an AI summary + quiz instantly</p>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          type="text"
          placeholder="https://www.youtube.com/watch?v=..."
          value={videoUrl}
          onChange={e => setVideoUrl(e.target.value)}
          required
        />
        <button style={styles.btn} disabled={loading}>
          {loading ? 'Analyzing...' : 'Summarize'}
        </button>
      </form>

      {error && <p style={styles.error}>{error}</p>}

      {loading && (
        <div style={styles.loadingBox}>
          <p>🤖 AI is analyzing the video...</p>
        </div>
      )}

      {result && (
        <div style={styles.resultBox}>
          <h2 style={styles.videoTitle}>{result.videoTitle}</h2>

          <div style={styles.tabs}>
            {['summary', 'keypoints', 'quiz'].map(tab => (
              <button
                key={tab}
                style={{
                  ...styles.tab,
                  ...(activeTab === tab ? styles.activeTab : {})
                }}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'summary' ? '📝 Summary' :
                 tab === 'keypoints' ? '🔑 Key Points' : '❓ Quiz'}
              </button>
            ))}
          </div>

          {activeTab === 'summary' && (
            <div style={styles.content}>
              <p style={styles.summaryText}>{result.summary}</p>
            </div>
          )}

          {activeTab === 'keypoints' && (
            <div style={styles.content}>
              {result.keyPoints.map((point, i) => (
                <div key={i} style={styles.keyPoint}>
                  <span style={styles.keyNum}>{i + 1}</span>
                  <p style={styles.keyText}>{point}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'quiz' && (
            <div style={styles.content}>
              <QuizSection quiz={result.quiz} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function QuizSection({ quiz }) {
  const [answers, setAnswers] = useState({});

  const handleAnswer = (qIndex, oIndex) => {
    if (answers[qIndex] !== undefined) return;
    setAnswers(prev => ({ ...prev, [qIndex]: oIndex }));
  };

  const score = Object.keys(answers).filter(
    i => answers[i] === quiz[i].correct
  ).length;

  return (
    <div>
      {Object.keys(answers).length === quiz.length && (
        <div style={styles.scoreBox}>
          🎯 Your Score: {score}/{quiz.length}
        </div>
      )}
      {quiz.map((q, qi) => (
        <div key={qi} style={styles.question}>
          <p style={styles.questionText}>{qi + 1}. {q.question}</p>
          {q.options.map((opt, oi) => {
            const isAnswered = answers[qi] !== undefined;
            const isSelected = answers[qi] === oi;
            const isCorrect = q.correct === oi;
            let bgColor = 'white';
            if (isAnswered && isCorrect) bgColor = '#c6f6d5';
            if (isAnswered && isSelected && !isCorrect) bgColor = '#fed7d7';
            return (
              <button
                key={oi}
                style={{ ...styles.option, background: bgColor }}
                onClick={() => handleAnswer(qi, oi)}
                disabled={isAnswered}
              >
                {opt}
              </button>
            );
          })}
          {answers[qi] !== undefined && (
            <p style={styles.explanation}>💡 {q.explanation}</p>
          )}
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { maxWidth: '800px', margin: '0 auto', padding: '2rem' },
  hero: { textAlign: 'center', marginBottom: '2rem' },
  title: { fontSize: '2.5rem', color: '#1a1a2e' },
  subtitle: { color: '#718096', fontSize: '1.1rem' },
  form: { display: 'flex', gap: '1rem', marginBottom: '2rem' },
  input: {
    flex: 1, padding: '0.75rem 1rem',
    border: '2px solid #e2e8f0', borderRadius: '8px',
    fontSize: '1rem'
  },
  btn: {
    padding: '0.75rem 1.5rem', background: '#1a1a2e',
    color: 'white', border: 'none', borderRadius: '8px',
    fontSize: '1rem', cursor: 'pointer', whiteSpace: 'nowrap'
  },
  error: { color: '#e53e3e', textAlign: 'center' },
  loadingBox: {
    textAlign: 'center', padding: '2rem',
    background: '#ebf8ff', borderRadius: '12px'
  },
  resultBox: {
    background: 'white', borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)', overflow: 'hidden'
  },
  videoTitle: {
    padding: '1.5rem', margin: 0,
    background: '#1a1a2e', color: 'white'
  },
  tabs: { display: 'flex', borderBottom: '2px solid #e2e8f0' },
  tab: {
    flex: 1, padding: '1rem', border: 'none',
    background: 'white', cursor: 'pointer', fontSize: '1rem'
  },
  activeTab: {
    borderBottom: '3px solid #1a1a2e',
    fontWeight: 'bold'
  },
  content: { padding: '1.5rem' },
  summaryText: { lineHeight: 1.8, color: '#2d3748' },
  keyPoint: {
    display: 'flex', gap: '1rem',
    alignItems: 'flex-start', marginBottom: '1rem'
  },
  keyNum: {
    background: '#1a1a2e', color: 'white',
    borderRadius: '50%', width: '28px', height: '28px',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', flexShrink: 0, fontSize: '0.85rem'
  },
  keyText: { margin: 0, lineHeight: 1.6, color: '#2d3748' },
  scoreBox: {
    background: '#c6f6d5', padding: '1rem',
    borderRadius: '8px', marginBottom: '1.5rem',
    textAlign: 'center', fontWeight: 'bold', fontSize: '1.2rem'
  },
  question: { marginBottom: '1.5rem' },
  questionText: { fontWeight: 'bold', marginBottom: '0.75rem' },
  option: {
    display: 'block', width: '100%', padding: '0.75rem',
    marginBottom: '0.5rem', border: '1px solid #e2e8f0',
    borderRadius: '8px', cursor: 'pointer', textAlign: 'left',
    fontSize: '0.95rem'
  },
  explanation: {
    color: '#2b6cb0', background: '#ebf8ff',
    padding: '0.75rem', borderRadius: '8px', marginTop: '0.5rem'
  }
};

export default Home;








