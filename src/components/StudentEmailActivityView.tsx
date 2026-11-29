import { useMemo, useState } from 'react';
import { Lock, Mail, RefreshCw, Search, ShieldCheck } from 'lucide-react';
import {
  authorizeGmailAccess,
  fetchGmailMessagesForTracking,
  getGmailAccessToken,
  saveEmailActivityItems,
  upsertTrackedEmail,
} from '../lib/firebase';
import type { EmailActivityItem, TrackedEmailAccount } from '../utils/plannerEngine';

interface StudentEmailActivityViewProps {
  trackedAccounts: TrackedEmailAccount[];
  emailActivity: EmailActivityItem[];
}

export function StudentEmailActivityView({
  trackedAccounts,
  emailActivity,
}: StudentEmailActivityViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | EmailActivityItem['category']>('all');
  const [isSyncing, setIsSyncing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const activeAuthorized = trackedAccounts.filter((a) => a.authorized && a.trackingEnabled);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return emailActivity.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.subject.toLowerCase().includes(q) ||
        item.sender.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q)
      );
    });
  }, [emailActivity, searchQuery, categoryFilter]);

  const handleSyncEmail = async () => {
    const primary = activeAuthorized[0];
    if (!primary) return;
    setIsSyncing(true);
    setStatusMessage(null);
    try {
      let token = getGmailAccessToken();
      if (!token) {
        const res = await authorizeGmailAccess(primary.email);
        token = res.accessToken || getGmailAccessToken();
      }
      if (!token) {
        setStatusMessage('Signed in! Complete OAuth consent popup to read Gmail headers.');
        return;
      }
      const items = await fetchGmailMessagesForTracking(
        token,
        primary.email,
        primary.studentId,
        10,
      );
      if (items.length > 0) {
        await saveEmailActivityItems(items);
      }
      await upsertTrackedEmail({
        ...primary,
        authorized: true,
        lastSyncedAt: new Date().toISOString(),
      });
      setStatusMessage(
        `Synced ${items.length} recent school/study message${items.length === 1 ? '' : 's'}.`,
      );
    } catch (err: any) {
      setStatusMessage(err?.message || 'Could not sync Gmail right now.');
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
            Marie’s Study Plan · Authorized Email Activity
          </p>
          <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
            Email Activity
          </h1>
          <p className="text-sm text-rose-900/80 dark:text-pink-100/80 max-w-2xl">
            Read-only school and study notifications synced from your educator-enabled, authorized Gmail account.
          </p>
        </div>

        <button
          type="button"
          disabled={isSyncing || activeAuthorized.length === 0}
          onClick={handleSyncEmail}
          className="liquid-btn-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{isSyncing ? 'Syncing...' : 'Refresh Inbox'}</span>
        </button>
      </header>

      <div className="liquid-glass rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-rose-900 dark:text-pink-100">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          <span>
            Connected account{activeAuthorized.length > 1 ? 's' : ''}:{' '}
            <strong className="font-mono">
              {activeAuthorized.map((a) => a.email).join(', ') || 'Authorized'}
            </strong>
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-rose-700 dark:text-pink-300">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Read-only permissions · No password stored</span>
        </span>
      </div>

      {statusMessage && (
        <p className="text-xs font-medium text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700/50 rounded-xl px-4 py-2.5">
          {statusMessage}
        </p>
      )}

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-rose-500 dark:text-pink-300 absolute left-3.5 top-2.5" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subject, teacher, or snippet..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/80 dark:bg-rose-950/65 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as any)}
          aria-label="Filter email category"
          className="px-3.5 py-2 rounded-xl bg-white/80 dark:bg-rose-950/65 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50"
        >
          <option value="all">All Categories</option>
          <option value="assignment">Assignments</option>
          <option value="deadline">Deadlines</option>
          <option value="school">School Updates</option>
          <option value="general">General</option>
        </select>
      </div>

      {/* Email Metadata Cards */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="liquid-glass rounded-2xl p-8 text-center text-sm text-rose-800/80 dark:text-pink-200/80">
            <Mail className="w-7 h-7 mx-auto mb-2 text-pink-500 opacity-80" aria-hidden="true" />
            No messages synced yet. Click “Refresh Inbox” to load authorized email headers.
          </div>
        ) : (
          filteredItems.map((item) => (
            <article
              key={item.id}
              className="liquid-glass rounded-2xl p-4 sm:p-5 space-y-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm sm:text-base font-semibold text-rose-950 dark:text-pink-50">
                  {item.subject}
                </h2>
                <span className="text-xs text-rose-700 dark:text-pink-300 tabular-nums">
                  {new Date(item.receivedAt).toLocaleString([], {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
              <p className="text-xs text-rose-800 dark:text-pink-200">
                From: {item.sender} · <span className="capitalize">{item.category}</span>
                {item.unread ? ' · Unread' : ''}
              </p>
              {item.snippet && (
                <p className="text-sm text-rose-900/85 dark:text-pink-100/85 leading-relaxed">
                  {item.snippet}
                </p>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
