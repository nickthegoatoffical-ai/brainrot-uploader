
'use client';

import { useState } from 'react';

export default function Home() {
  const [result, setResult] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function generate() {
    setBusy(true);
    setMessage('');

    try {
      const r = await fetch('/api/generate', {
        method: 'POST'
      });

      const data = await r.json();

      if (!r.ok) throw new Error(data.error || 'Generation failed');

      setResult(data);
      setMessage('Brainrot episode generated successfully!');
    } catch (e: any) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main style={{
      background: '#0b0d12',
      color: 'white',
      minHeight: '100vh',
      padding: 30,
      fontFamily: 'Arial'
    }}>
      <h1>Brainrot Studio</h1>
      <h2>Your Daily Brainrot Factory</h2>

      <p>Generate random AI brainrot content.</p>

      <button
        onClick={generate}
        disabled={busy}
        style={{
          padding: 15,
          borderRadius: 10,
          background: '#c6ff5e',
          fontWeight: 'bold'
        }}
      >
        {busy ? 'Generating...' : 'Generate Brainrot'}
      </button>

      {message && <p>{message}</p>}

      {result && (
        <section>
          <h2>{result.title}</h2>
          <p>{result.caption}</p>

          <h3>Hashtags</h3>
          <p>{result.hashtags?.join(' ')}</p>

          <h3>Voiceover Script</h3>
          <p>{result.script}</p>

          {result.audioUrl && (
            <audio controls src={result.audioUrl} />
          )}
        </section>
      )}
    </main>
  );
}
