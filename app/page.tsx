'use client';

import { useState } from 'react';

const ACCENT = 'from-red-500 to-red-700';
const BG = 'bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900';
const ACCENT_TEXT = 'text-red-400';
const ACCENT_BORDER = 'border-red-500/30';
const ACCENT_BG = 'bg-red-500/10';

interface FormState {
  rooms: string;
  dimensions: string;
  priorities: string;
  style: string;
  familySize: string;
}

const ROOM_TYPES = ['Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', '4+ Bedroom', 'Custom'];
const STYLE_OPTIONS = ['Open Concept', 'Traditional', 'Modern', 'Transitional', 'Any'];
const FAMILY_SIZES = ['Single', 'Couple', 'Small Family (2-3)', 'Large Family (4+)', 'Shared Living'];

export default function FloorPlanPage() {
  const [form, setForm] = useState<FormState>({
    rooms: '', dimensions: '', priorities: '', style: '', familySize: '',
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are a professional residential architect and interior designer. Generate a detailed floor plan layout based on the following requirements:

**Rooms Needed:** ${form.rooms || 'Not specified'}
**Room Dimensions / Home Size:** ${form.dimensions || 'Not specified'}
**Priority Requirements:** ${form.priorities || 'Not specified'}
**Style Preference:** ${form.style || 'Not specified'}
**Household Size:** ${form.familySize || 'Not specified'}

Please provide:
1. A suggested room layout with approximate dimensions for each room
2. Traffic flow analysis showing how people move through the space
3. Furniture placement suggestions for each room
4. Natural light optimization tips
5. Storage optimization strategies
6. Any structural considerations or suggestions

Format the response with clear markdown headers, bullet points, and a suggested floor plan description. Use visual text diagrams where helpful (e.g., arrows, grid representations).`,
        }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      setOutput(data.result || 'No output generated.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <div className={`min-h-screen ${BG} text-gray-100`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className={`inline-block p-3 rounded-2xl ${ACCENT_BG} border ${ACCENT_BORDER} mb-4`}>
            <svg className={`w-10 h-10 ${ACCENT_TEXT}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Floor Plan Generator</h1>
          <p className="text-gray-400 text-sm">AI-powered room layout optimizer with traffic flow analysis</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className={`rounded-xl p-6 ${ACCENT_BG} border ${ACCENT_BORDER} space-y-4`}>
            <h2 className={`font-semibold ${ACCENT_TEXT} text-sm uppercase tracking-wider`}>Room Requirements</h2>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Home Size / Layout</label>
              <select value={form.rooms} onChange={update('rooms')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-red-500/60">
                <option value="">Select home type...</option>
                {ROOM_TYPES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Dimensions (e.g., 40x60 ft, or total sq ft)</label>
              <input value={form.dimensions} onChange={update('dimensions')} placeholder="e.g., 2000 sq ft, 2-story" className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-red-500/60 placeholder-gray-600" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Style Preference</label>
              <select value={form.style} onChange={update('style')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-red-500/60">
                <option value="">Select style...</option>
                {STYLE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Household Size &amp; Composition</label>
              <select value={form.familySize} onChange={update('familySize')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-red-500/60">
                <option value="">Select household...</option>
                {FAMILY_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Priority Requirements &amp; Special Needs</label>
              <textarea value={form.priorities} onChange={update('priorities')} rows={3} placeholder="e.g., Home office, wheelchair accessible, natural light in kitchen, separate guest suite, kids play area..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-red-500/60 placeholder-gray-600 resize-none" />
            </div>
          </div>

          <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${loading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : `bg-gradient-to-r ${ACCENT} text-white hover:opacity-90 shadow-lg`}`}>
            {loading ? 'Generating Floor Plan...' : 'Generate Floor Plan Layout'}
          </button>

          {error && <div className="rounded-lg p-4 bg-red-900/20 border border-red-500/30 text-red-400 text-sm">{error}</div>}

          {output && (
            <div className="rounded-xl border border-gray-700 bg-gray-900/80 p-6">
              <div className="prose prose-invert prose-sm max-w-none">
                <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
