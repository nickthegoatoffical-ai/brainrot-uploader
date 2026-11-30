'use client';
import {useState} from 'react';
export default function Home() {
  const [result,setResult]=useState<any>(null);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  async function generate(){
    setBusy(true); setMessage('');
    try {
      const r=await fetch('/api/generate',{method:'POST'});
      const data=await r.json();
      if(!r.ok) throw new Error(data.error || 'Generation failed');
      setResult(data); setMessage('Script and voiceover generated. Video rendering and TikTok publishing still need provider setup and TikTok approval.');
    } catch(e:any){setMessage(e.message);}
    finally{setBusy(false);}
  }
  return <main className="wrap">
    <header><div className="mark">BR</div><div><p className="eyebrow">AUTOMATED CREATOR WORKSPACE</p><h1>Brainrot Studio</h1></div></header>
    <section className="hero"><p className="eyebrow">YOUR DAILY CONTENT FACTORY</p><h2>One fresh brainrot idea<br/>every day at 10 AM.</h2><p>Generate a chaotic short-form script, a random title, hashtags and an AI voiceover. Connect a video renderer and approved TikTok publishing workflow to complete the pipeline.</p><button onClick={generate} disabled={busy}>{busy?'Generating…':'Generate a brainrot episode'}</button>{message&&<p className="notice">{message}</p>}</section>
    {result&&<section className="panel"><p className="eyebrow">NEW EPISODE</p><h2>{result.title}</h2><p>{result.caption}</p><div className="tags">{(result.hashtags||[]).map((x:string)=><span key={x}>{x}</span>)}</div><h3>Voiceover script</h3><p className="script">{result.script}</p>{result.audioUrl&&<audio controls src={result.audioUrl}/>}</section>}
    <section className="grid"><article className="panel"><h3>1 · Generate</h3><p>OpenAI creates a new concept, script, title and narration.</p></article><article className="panel"><h3>2 · Render</h3><p>Add a video-rendering provider to combine visuals, captions, narration and licensed sounds.</p></article><article className="panel"><h3>3 · Publish</h3><p>Use TikTok's official Content Posting API after app review and creator authorization.</p></article></section>
    <footer>Keep API keys on the server. Never paste secrets into this page or commit them to GitHub.</footer>
  </main>;
}
