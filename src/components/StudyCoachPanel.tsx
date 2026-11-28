import { useState } from 'react';
import { Loader2, Send, Sparkles } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'marie' | 'coach';
  text: string;
}

interface StudyCoachPanelProps {
  contextTitle?: string;
  contextText?: string;
  starterPrompts?: string[];
  compact?: boolean;
}

const DEFAULT_STARTERS = [
  'Explain this in simpler words',
  'Give me a step-by-step practice example',
  'Quiz me with one quick question',
];

export function StudyCoachPanel({
  contextTitle,
  contextText,
  starterPrompts = DEFAULT_STARTERS,
  compact = false,
}: StudyCoachPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      role: 'marie',
      text: trimmed,
    };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/tutor-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          contextTitle,
          contextText,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not reach Study Coach.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          role: 'coach',
          text: data.reply || 'Let us walk through this together—what part feels trickiest?',
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach Study Coach right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-label="AI Study Coach"
      className={`liquid-glass rounded-2xl ${compact ? 'p-5' : 'p-6'} space-y-4`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-pink-600 text-white inline-flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display font-bold text-base sm:text-lg text-rose-950 dark:text-pink-50">
              AI Study Coach
            </h2>
            <p className="text-xs text-rose-800/80 dark:text-pink-200/75">
              {contextTitle
                ? `Focused on: ${contextTitle}`
                : 'Ask about any Grade 7 topic, homework idea, or custom lesson'}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Starter Buttons */}
      <div className="flex flex-wrap gap-2">
        {starterPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={loading}
            onClick={() => sendQuestion(prompt)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-pink-800 dark:text-pink-100 bg-rose-50/90 dark:bg-pink-950/60 border border-rose-200/70 dark:border-pink-400/20 hover:bg-rose-100 dark:hover:bg-pink-900/60 transition-colors disabled:opacity-50 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Conversation Feed */}
      {messages.length > 0 && (
        <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-3.5 rounded-xl text-sm leading-relaxed whitespace-pre-line ${
                msg.role === 'marie'
                  ? 'bg-pink-600 text-white ml-8'
                  : 'bg-rose-50/80 dark:bg-rose-950/55 text-rose-950 dark:text-pink-50 border border-rose-200/60 dark:border-pink-400/20 mr-4'
              }`}
            >
              <span className="block text-[11px] font-semibold opacity-80 mb-1">
                {msg.role === 'marie' ? 'You' : 'Study Coach'}
              </span>
              {msg.text}
            </div>
          ))}
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="text-xs font-medium text-rose-800 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/70 border border-rose-300 dark:border-rose-500/40 rounded-xl px-3.5 py-2.5"
        >
          {error}
        </p>
      )}

      {/* Ask Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendQuestion(input);
        }}
        className="flex items-center gap-2"
      >
        <label htmlFor="study-coach-input" className="sr-only">
          Ask Study Coach a question
        </label>
        <input
          id="study-coach-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for a simpler explanation, example, or study tip..."
          className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 placeholder:text-rose-400 dark:placeholder:text-pink-300/50 focus:outline-none focus:ring-2 focus-visible:ring-pink-600"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send question to Study Coach"
          className="liquid-btn-primary inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold disabled:opacity-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{loading ? 'Thinking...' : 'Ask'}</span>
        </button>
      </form>
    </section>
  );
}
