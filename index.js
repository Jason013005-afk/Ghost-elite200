
import { useState } from 'react';

export default function Home() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSummon = async () => {
    setLoading(true);
    const res = await fetch('/api/summon', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: input })
    });
    const data = await res.json();
    setResponse(data.result || 'An error disturbed the summoning circle...');
    setLoading(false);
  };

  return (
    <main style={{
      backgroundColor: '#000',
      color: '#00ffe7',
      fontFamily: 'monospace',
      minHeight: '100vh',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '2rem' }}>👻 Ghostnode</h1>
      <p>Speak to the spirits of the codebase...</p>
      <textarea
        style={{ width: '90%', padding: '1rem', margin: '1rem 0', background: '#111', color: '#00ffe7' }}
        rows="4"
        placeholder="Ask something..."
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <br />
      <button
        style={{ padding: '0.5rem 1.5rem', backgroundColor: '#00ffe7', color: '#000', fontWeight: 'bold', cursor: 'pointer' }}
        onClick={handleSummon}
      >
        {loading ? 'Summoning...' : 'Summon'}
      </button>
      <div style={{ marginTop: '2rem', whiteSpace: 'pre-wrap' }}>
        {response}
      </div>
    </main>
  );
}
