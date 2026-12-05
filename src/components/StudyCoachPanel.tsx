import { useState } from 'react';
import { BookOpen, Send } from 'lucide-react';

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
  'Summarize key takeaways',
  'Show key terms & definitions',
  'Quiz me with a quick check',
];

function buildLocalStudyReply(
  question: string,
  contextTitle?: string,
  contextText?: string,
): string {
  const q = question.toLowerCase();
  const lines = (contextText || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    if (q.includes('fraction')) {
      return 'Quick Grade 7 tip on fractions: Find a common denominator before adding or subtracting, multiply numerators and denominators straight across when multiplying, and multiply by the reciprocal when dividing.';
    }
    if (q.includes('photosynthesis')) {
      return 'Photosynthesis summary: Plants use sunlight, water (H₂O), and carbon dioxide (CO₂) inside chloroplasts to make glucose (sugar) and release oxygen (O₂).';
    }
    return 'Pick any Grade 7 subject from the Subjects menu or create a Quick Custom Lesson on the left with your own notes, key terms (Term: Definition), and summary!';
  }

  const vocabLines = lines.filter((l) => l.includes(':') && l.indexOf(':') < 45);
  const summaryLine = lines[0];

  if (q.includes('term') || q.includes('vocab') || q.includes('defin')) {
    if (vocabLines.length > 0) {
      return `Key terms for ${contextTitle || 'this lesson'}:\n• ${vocabLines.slice(0, 5).join('\n• ')}`;
    }
  }

  if (q.includes('quiz') || q.includes('question') || q.includes('check')) {
    if (vocabLines.length > 0) {
      const first = vocabLines[0];
      const term = first.split(':')[0].trim();
      const def = first.split(':').slice(1).join(':').trim();
      return `Quick self-check on "${contextTitle || 'this topic'}":\nTry explaining "${term}" in your own words before checking!\n\nHint: ${def}`;
    }
    return `Quick self-check: Without looking back at "${contextTitle || 'the notes'}", write down 2 main ideas from this lesson in your own words, then compare with the Lesson Summary below.`;
  }

  if (q.includes('simpl') || q.includes('summar') || q.includes('takeaway') || q.includes('explain')) {
    const bulletLines = lines.slice(0, 4);
    return `Here is a quick breakdown of ${contextTitle || 'this lesson'}:\n• ${bulletLines.join('\n• ')}`;
  }

  // Keyword match inside lesson context
  const keywords = q
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4);

  const matched = lines.filter((line) => {
    const lower = line.toLowerCase();
    return keywords.some((kw) => lower.includes(kw));
  });

  if (matched.length > 0) {
    return `From "${contextTitle || 'your lesson notes'}":\n• ${matched.slice(0, 3).join('\n• ')}`;
  }

  return `Overview of ${contextTitle || 'this topic'}:\n${summaryLine}\n\nTip: Try asking about a specific vocabulary term, or tap "Show key terms & definitions" above.`;
}

export function StudyCoachPanel({
  contextTitle,
  contextText,
  starterPrompts = DEFAULT_STARTERS,
  compact = false,
}: StudyCoachPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      role: 'marie',
      text: trimmed,
    };
    const replyMsg: ChatMessage = {
      id: `c-${Date.now() + 1}`,
      role: 'coach',
      text: buildLocalStudyReply(trimmed, contextTitle, contextText),
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput('');
  };

  return (
    <section
      aria-label="Lesson Study Helper"
      className={`liquid-glass rounded-2xl ${compact ? 'p-5' : 'p-6'} space-y-4`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-pink-600 text-white inline-flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display font-bold text-base sm:text-lg text-rose-950 dark:text-pink-50">
              Lesson Study Helper
            </h2>
            <p className="text-xs text-rose-800/80 dark:text-pink-200/75">
              {contextTitle
                ? `Focused on: ${contextTitle}`
                : 'Quick key-term lookup, takeaways, and self-check prompts'}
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
            onClick={() => sendQuestion(prompt)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-pink-800 dark:text-pink-100 bg-rose-50/90 dark:bg-pink-950/60 border border-rose-200/70 dark:border-pink-400/20 hover:bg-rose-100 dark:hover:bg-pink-900/60 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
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
                {msg.role === 'marie' ? 'You' : 'Study Helper'}
              </span>
              {msg.text}
            </div>
          ))}
        </div>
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
          Look up a term or ask a study check question
        </label>
        <input
          id="study-coach-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search a key term, ask for a summary, or try a self-check..."
          className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 placeholder:text-rose-400 dark:placeholder:text-pink-300/50 focus:outline-none focus:ring-2 focus-visible:ring-pink-600"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          aria-label="Check topic in Study Helper"
          className="liquid-btn-primary inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold disabled:opacity-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>Check</span>
        </button>
      </form>
    </section>
  );
}
