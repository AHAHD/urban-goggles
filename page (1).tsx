'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu, Sparkles, Copy, Check, RefreshCw, Loader2,
  Mail, MessageSquare, Twitter, Instagram, Linkedin,
  Mic, Video, Zap, ChevronDown, User
} from 'lucide-react';
import { useProfile, useAppStore } from '@/lib/store';

const AVATAR_MODES = [
  { id: 'post', icon: Instagram, label: 'Write a post', desc: 'As if you typed it yourself', color: '#f472b6' },
  { id: 'reply', icon: MessageSquare, label: 'Reply to comment', desc: 'In your exact tone', color: '#a78bfa' },
  { id: 'email', icon: Mail, label: 'Brand email', desc: 'Professional yet authentic', color: '#22d3ee' },
  { id: 'tweet', icon: Twitter, label: 'Tweet / Thread', desc: 'Punchy, on-brand', color: '#6366f1' },
  { id: 'bio', icon: Linkedin, label: 'Bio / About', desc: 'Across any platform', color: '#fbbf24' },
  { id: 'caption', icon: Zap, label: 'Video caption', desc: 'Hook + body + CTA', color: '#34d399' },
];

const SAMPLE_CONTEXT = {
  post: 'Write a carousel post about the biggest mistake I made growing my account',
  reply: 'A fan commented: "This changed my life, how do I start?" — Reply to them',
  email: 'A brand called FreshBrew Coffee wants to sponsor my content for ₹30K',
  tweet: 'Share my opinion on AI replacing content creators — controversial take',
  bio: 'Write my Instagram bio that stops people from scrolling',
  caption: 'I just hit 50K followers — write my celebratory reel caption',
};

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy}
      className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all btn-ghost">
      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export default function DigitalTwinPage() {
  const profile = useProfile();
  const { addToast } = useAppStore();
  const [mode, setMode] = useState('post');
  const [context, setContext] = useState(SAMPLE_CONTEXT.post);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [showExamples, setShowExamples] = useState(false);

  useEffect(() => {
    setContext(SAMPLE_CONTEXT[mode as keyof typeof SAMPLE_CONTEXT] || '');
    setResult('');
  }, [mode]);

  const generate = async () => {
    if (!context.trim()) return;
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/ai/digital-twin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, context, profile }),
      });
      const data = await res.json();
      if (data.success) setResult(data.output);
      else addToast({ type: 'error', title: 'Generation failed', message: 'Please try again.' });
    } catch {
      addToast({ type: 'error', title: 'Connection error', message: 'Check your API key.' });
    } finally {
      setLoading(false);
    }
  };

  const activeMode = AVATAR_MODES.find(m => m.id === mode)!;

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #6366f1, #f472b6)' }}>
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-black" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
            Digital Twin
          </h1>
          <span className="text-xs px-2.5 py-1 rounded-full font-medium"
            style={{ background: 'rgba(99,102,241,0.1)', color: '#a78bfa', border: '1px solid rgba(99,102,241,0.25)' }}>
            Beta
          </span>
        </div>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Your AI twin that writes, replies, and communicates exactly like you
        </p>
      </motion.div>

      {/* Twin profile card */}
      {profile && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="rounded-2xl p-4 flex items-center gap-4"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(244,114,182,0.06))', border: '1px solid rgba(99,102,241,0.2)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a78bfa)', color: 'white', fontFamily: 'var(--font-display)' }}>
            {profile.name?.[0] || 'C'}
          </div>
          <div className="flex-1">
            <p className="font-bold" style={{ color: 'var(--text-primary)' }}>{profile.name}'s Digital Twin</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Trained on: {profile.tone} tone · {profile.niche} niche · {profile.platforms?.join(', ')}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(52,211,153,0.1)', color: '#34d399', border: '1px solid rgba(52,211,153,0.2)' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Active
          </div>
        </motion.div>
      )}

      {/* Mode grid */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {AVATAR_MODES.map(m => (
          <button key={m.id} onClick={() => setMode(m.id)}
            className="p-4 rounded-2xl text-left transition-all duration-150"
            style={{
              background: mode === m.id ? `${m.color}12` : 'var(--bg-surface)',
              border: mode === m.id ? `1px solid ${m.color}40` : '1px solid var(--border-subtle)',
            }}>
            <m.icon className="w-4 h-4 mb-2.5" style={{ color: m.color }} />
            <p className="text-sm font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
              {m.label}
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{m.desc}</p>
          </button>
        ))}
      </motion.div>

      {/* Input area */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="card space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            What should your twin write?
          </label>
          <button onClick={() => setShowExamples(!showExamples)}
            className="flex items-center gap-1 text-xs" style={{ color: '#6366f1' }}>
            Examples <ChevronDown className={`w-3 h-3 transition-transform ${showExamples ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <AnimatePresence>
          {showExamples && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="grid grid-cols-1 gap-2 pb-2">
                {Object.entries(SAMPLE_CONTEXT).slice(0, 4).map(([k, v]) => (
                  <button key={k} onClick={() => { setMode(k); setContext(v); setShowExamples(false); }}
                    className="text-left text-xs px-3 py-2 rounded-xl transition-all"
                    style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }}>
                    {v}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <textarea
          className="input-field resize-none h-28"
          placeholder={`Tell your twin what to write as ${profile?.name || 'you'}...`}
          value={context}
          onChange={e => setContext(e.target.value)}
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: activeMode.color }} />
            Mode: <span style={{ color: 'var(--text-secondary)' }}>{activeMode.label}</span>
          </div>
          <button onClick={generate} disabled={loading || !context.trim()} className="btn-primary disabled:opacity-50">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {loading ? 'Writing as you...' : 'Generate'}
          </button>
        </div>
      </motion.div>

      {/* Output */}
      <AnimatePresence>
        {(result || loading) && (
          <motion.div key="output" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }} className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #f472b6)' }}>
                  <Cpu className="w-3 h-3 text-white" />
                </div>
                <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  {profile?.name}'s Twin wrote:
                </span>
              </div>
              {result && (
                <div className="flex items-center gap-2">
                  <button onClick={generate} className="btn-ghost text-xs flex items-center gap-1.5 px-2.5 py-1.5">
                    <RefreshCw className="w-3 h-3" /> Retry
                  </button>
                  <CopyBtn text={result} />
                </div>
              )}
            </div>

            {loading ? (
              <div className="flex items-center gap-3 py-4">
                <Loader2 className="w-5 h-5 animate-spin flex-shrink-0" style={{ color: '#6366f1' }} />
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Channeling {profile?.name || 'your'} voice...
                </p>
              </div>
            ) : (
              <div className="rounded-xl p-4" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--text-primary)' }}>
                  {result}
                </p>
              </div>
            )}

            {result && (
              <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
                ✓ Matches your {profile?.tone} tone · {profile?.niche} niche
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
