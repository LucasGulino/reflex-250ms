'use client';

import React from 'react';

type Phase = 'idle' | 'waiting' | 'tap' | 'summary';

export default function Game() {
  const ROUNDS = 5;
  const [phase, setPhase] = React.useState<Phase>('idle');
  const [round, setRound] = React.useState(0);
  const [times, setTimes] = React.useState<number[]>([]);
  const startRef = React.useRef<number | null>(null);
  const timeoutRef = React.useRef<number | null>(null);

  const isWorldApp = typeof window !== 'undefined' && (window as any).MiniKit?.isInstalled?.();

  function start() {
    setTimes([]);
    setRound(0);
    setPhase('waiting');
    scheduleNext();
  }

  function scheduleNext() {
    // Random delay 800–2200ms
    const delay = 800 + Math.floor(Math.random() * 1400);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      startRef.current = performance.now();
      setPhase('tap');
    }, delay);
  }

  function handleTap() {
    if (phase !== 'tap' || startRef.current == null) return;
    const t = performance.now() - startRef.current;
    const nextTimes = [...times, t];
    setTimes(nextTimes);

    const nextRound = round + 1;
    setRound(nextRound);

    if (nextRound >= ROUNDS) {
      setPhase('summary');
    } else {
      setPhase('waiting');
      scheduleNext();
    }
  }

  function reset() {
    setPhase('idle');
    setTimes([]);
    setRound(0);
    startRef.current = null;
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
  }

  const avg = times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0;

  return (
    <div style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', background: '#0b0f1a', color: '#fff', padding: 16 }}>
      <div style={{ width: '100%', maxWidth: 480 }}>
        <h1 style={{ margin: '8px 0 4px', fontSize: 28, fontWeight: 800 }}>Reflex <span style={{ color: '#7cc7ff' }}>250ms</span></h1>
        <p style={{ opacity: 0.85, marginTop: 0 }}>
          Tape dès que le panneau passe au <strong>VERT</strong>. 5 manches. Vise <strong>&lt; 250 ms</strong> de moyenne.
        </p>
        <div style={{ borderRadius: 16, overflow: 'hidden', background: phase === 'tap' ? '#0dd66e' : '#1b2233', boxShadow: '0 8px 28px rgba(0,0,0,0.35)' }}>
          <div
            onClick={handleTap}
            style={{
              height: 200,
              display: 'grid',
              placeItems: 'center',
              userSelect: 'none',
              touchAction: 'manipulation',
              cursor: phase === 'tap' ? 'pointer' : 'default',
              transition: 'background 200ms ease'
            }}
          >
            {phase === 'idle' && <span style={{ opacity: 0.8 }}>Prêt ?</span>}
            {phase === 'waiting' && <span style={{ opacity: 0.8 }}>…</span>}
            {phase === 'tap' && <span style={{ fontSize: 24, fontWeight: 800 }}>TAPE !</span>}
            {phase === 'summary' && <span style={{ fontSize: 20 }}>Moyenne : <strong>{avg} ms</strong></span>}
          </div>
        </div>

        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          {phase === 'idle' && <button onClick={start} style={btn()}>Démarrer</button>}
          {phase !== 'idle' && phase !== 'summary' && <button onClick={reset} style={btn('ghost')}>Réinitialiser</button>}
          {phase === 'summary' && (
            <>
              <button onClick={start} style={btn()}>Rejouer</button>
              <button onClick={reset} style={btn('ghost')}>Accueil</button>
            </>
          )}
        </div>

        <div style={{ marginTop: 12, fontSize: 14, opacity: 0.8 }}>
          <div>Manche : {Math.min(round + (phase === 'summary' ? 0 : 1), ROUNDS)} / {ROUNDS}</div>
          <div>Temps : {times.map((t, i) => <span key={i} style={{ marginRight: 6 }}>{Math.round(t)}ms</span>)}</div>
          <div style={{ marginTop: 8, opacity: 0.8 }}>
            {isWorldApp ? 'Ouvert dans World App ✅' : 'Astuce : ouvre dans World App pour une intégration complète.'}
          </div>
        </div>
      </div>
    </div>
  );
}

function btn(variant: 'solid' | 'ghost' = 'solid') {
  if (variant === 'ghost') {
    return {
      background: 'transparent',
      color: '#7cc7ff',
      padding: '10px 16px',
      borderRadius: 12,
      border: '1px solid #22304a',
      fontWeight: 700
    } as React.CSSProperties;
  }
  return {
    background: 'linear-gradient(90deg, #2d64ff, #7cc7ff)',
    color: '#0b0f1a',
    padding: '10px 16px',
    borderRadius: 12,
    border: '0',
    fontWeight: 800
  } as React.CSSProperties;
}
