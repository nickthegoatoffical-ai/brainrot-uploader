
'use client';

import { useState } from 'react';

export default function Home() {
  const [result, setResult] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [message, setMessage] = useState('');

  async function generate() {
    setBusy(true);
    setMessage('');
    setResult(null);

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

  async function shareToTikTok() {
    if (!result?.videoUrl) {
      setMessage('No MP4 video found. Check your generation API.');
      return;
    }

    setSharing(true);

    try {
      const response = await fetch(result.videoUrl);
      if (!response.ok) throw new Error('Could not load video');

      const blob = await response.blob();

      if (blob.type && !blob.type.includes('video')) {
        throw new Error('The video URL did not return a video file');
      }

      const file = new File(
        [blob],
        'brainrot-video.mp4',
        { type: 'video/mp4' }
      );

      if (
        navigator.canShare &&
        navigator.canShare({ files: [file] }) &&
        navigator.share
      ) {
        await navigator.share({
          files: [file],
          title: result.title || 'Italian Brainrot',
          text: result.caption || ''
        });

        setMessage('Choose TikTok in the sharing menu!');
      } else {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'brainrot-video.mp4';
        link.click();

        setMessage('Video downloaded! Open TikTok and upload it.');
        window.open('https://www.tiktok.com/upload', '_blank');
      }
    } catch (e: any) {
      if (e.name !== 'AbortError') {
        setMessage(e.message || 'Sharing failed');
      }
    } finally {
      setSharing(false);
    }
  }

  async function copyCaption() {
    if (!result) return;

    const text = [
      result.title,
      result.caption,
      ...(result.hashtags || [])
    ].filter(Boolean).join('\n\n');

    await navigator.clipboard.writeText(text);
    setMessage('Caption and hashtags copied!');
  }

  return (
    <main style={{
      background: '#0b0d12',
      color: 'white',
      minHeight: '100vh',
      padding: 25,
      fontFamily: 'Arial',
      maxWidth: 750,
      margin: 'auto'
    }}>
      <h1 style={{ color: '#c6ff5e', fontSize: 36 }}>
        Brainrot Studio
      </h1>

      <h2>Your Daily Brainrot Factory</h2>

      <p>Generate random Italian brainrot videos ready for TikTok.</p>

      <button
        onClick={generate}
        disabled={busy}
        style={{
          padding: 16,
          borderRadius: 12,
          background: '#c6ff5e',
          color: '#101010',
          fontWeight: 'bold',
          border: 'none',
          width: '100%',
          fontSize: 17,
          cursor: 'pointer'
        }}
      >
        {busy ? 'Generating Brainrot...' : 'Generate Brainrot'}
      </button>

      {message && (
        <p style={{ color: '#c6ff5e' }}>{message}</p>
      )}

      {result && (
        <section style={{
          marginTop: 30,
          background: '#171b25',
          padding: 20,
          borderRadius: 15
        }}>
          <h2>{result.title}</h2>

          {result.videoUrl && (
            <video
              src={result.videoUrl}
              controls
              playsInline
              style={{
                width: '100%',
                borderRadius: 12,
                marginBottom: 15
              }}
            />
          )}

          <h3>Caption</h3>
          <p>{result.caption}</p>

          <h3>Hashtags</h3>
          <p>{result.hashtags?.join(' ')}</p>

          <h3>Voiceover Script</h3>
          <p>{result.script}</p>

          {result.audioUrl && (
            <audio controls src={result.audioUrl} />
          )}

          {result.videoUrl && (
            <a
              href={result.videoUrl}
              download="brainrot-video.mp4"
              style={{
                display: 'block',
                textAlign: 'center',
                background: '#303746',
                color: 'white',
                padding: 15,
                borderRadius: 10,
                marginTop: 20,
                textDecoration: 'none'
              }}
            >
              Download MP4
            </a>
          )}

          <button
            onClick={copyCaption}
            style={{
              width: '100%',
              padding: 15,
              marginTop: 12,
              borderRadius: 10,
              border: 'none',
              fontWeight: 'bold'
            }}
          >
            Copy Title + Caption + Hashtags
          </button>

          <button
            onClick={shareToTikTok}
            disabled={sharing || !result.videoUrl}
            style={{
              width: '100%',
              padding: 17,
              marginTop: 12,
              borderRadius: 10,
              border: 'none',
              background: '#fe2c55',
              color: 'white',
              fontWeight: 'bold',
              fontSize: 17
            }}
          >
            {sharing ? 'Preparing Video...' : 'Share to TikTok'}
          </button>
        </section>
      )}
    </main>
  );
}
