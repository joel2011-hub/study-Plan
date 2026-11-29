import { useState } from 'react';
import { Bell, CheckCheck, MailCheck, ShieldCheck } from 'lucide-react';
import type { NavSection } from '../types/study';
import {
  authorizeGmailAccess,
  fetchGmailMessagesForTracking,
  getGmailAccessToken,
  saveEmailActivityItems,
  upsertTrackedEmail,
} from '../lib/firebase';
import type { StudentNotification, TrackedEmailAccount } from '../utils/plannerEngine';

interface StudentNotificationsViewProps {
  notifications: StudentNotification[];
  trackedAccounts: TrackedEmailAccount[];
  onMarkRead: (notificationId: string) => Promise<void>;
  onMarkAllRead: () => Promise<void>;
  onNavigate: (section: NavSection) => void;
}

export function StudentNotificationsView({
  notifications,
  trackedAccounts,
  onMarkRead,
  onMarkAllRead,
  onNavigate,
}: StudentNotificationsViewProps) {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [connectingEmailId, setConnectingEmailId] = useState<string | null>(null);
  const [consentMessage, setConsentMessage] = useState<string | null>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const visible = notifications.filter((n) => (filter === 'unread' ? !n.read : true));
  const pendingConsentAccounts = trackedAccounts.filter((a) => !a.authorized);

  const handleGrantConsent = async (account: TrackedEmailAccount) => {
    setConnectingEmailId(account.id);
    setConsentMessage(null);
    try {
      const authRes = await authorizeGmailAccess(account.email);
      const token = authRes.accessToken || getGmailAccessToken();
      if (token) {
        const synced = await fetchGmailMessagesForTracking(
          token,
          account.email,
          account.studentId,
          10,
        );
        if (synced.length > 0) {
          await saveEmailActivityItems(synced);
        }
      }
      await upsertTrackedEmail({
        ...account,
        authorized: true,
        lastSyncedAt: new Date().toISOString(),
      });
      setConsentMessage(
        `Authorized read-only Gmail sync for ${account.email}. Email Activity is now unlocked in your sidebar.`,
      );
    } catch (err: any) {
      setConsentMessage(err?.message || 'Could not complete Gmail sign-in consent.');
    } finally {
      setConnectingEmailId(null);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
            Marie’s Study Plan · Updates & Alerts
          </p>
          <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
            Notifications
          </h1>
          <p className="text-sm text-rose-900/80 dark:text-pink-100/80">
            Alerts whenever your educator updates your daily study planner, weekly goals, or email tracking preferences.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setFilter((f) => (f === 'all' ? 'unread' : 'all'))}
            className="px-3.5 py-2 rounded-xl bg-white/80 dark:bg-rose-950/65 border border-rose-200/80 dark:border-pink-400/25 text-xs font-semibold text-rose-900 dark:text-pink-100 whitespace-nowrap"
          >
            {filter === 'all' ? `Unread (${unreadCount})` : 'Show All'}
          </button>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="liquid-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap"
            >
              <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mark All Read</span>
            </button>
          )}
        </div>
      </header>

      {/* Pending Gmail Authorization Request Banner (if educator selected email for tracking) */}
      {pendingConsentAccounts.length > 0 && (
        <section className="liquid-glass rounded-2xl p-5 space-y-3 border border-pink-300/70 dark:border-pink-400/30">
          <div className="flex items-start gap-3">
            <MailCheck className="w-5 h-5 text-pink-600 dark:text-pink-300 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 flex-1">
              <h2 className="text-sm font-bold text-rose-950 dark:text-pink-50">
                Email Tracking Permission Requested
              </h2>
              <p className="text-xs text-rose-900/80 dark:text-pink-100/80">
                Your educator selected an email address for read-only assignment & school notification tracking. Email sync only begins if you authorize with Google (no passwords are ever shared).
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {pendingConsentAccounts.map((acct) => (
              <div
                key={acct.id}
                className="p-3 rounded-xl bg-white/80 dark:bg-rose-950/60 border border-rose-200/70 dark:border-pink-400/20 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="text-xs">
                  <p className="font-mono font-semibold text-rose-950 dark:text-pink-50">
                    {acct.email}
                  </p>
                  <p className="text-rose-700 dark:text-pink-300">Status: {acct.status}</p>
                </div>
                <button
                  type="button"
                  disabled={connectingEmailId === acct.id}
                  onClick={() => handleGrantConsent(acct)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white text-slate-900 border border-slate-300 hover:bg-slate-50 text-xs font-semibold shadow-sm whitespace-nowrap"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span>
                    {connectingEmailId === acct.id ? 'Connecting...' : 'Authorize Gmail Read-Only'}
                  </span>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {consentMessage && (
        <p className="text-xs font-medium text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700/50 rounded-xl px-4 py-2.5">
          {consentMessage}
        </p>
      )}

      {/* Notification Items */}
      <div className="space-y-3">
        {visible.length === 0 ? (
          <div className="liquid-glass rounded-2xl p-8 text-center text-sm text-rose-800/80 dark:text-pink-200/80">
            <Bell className="w-7 h-7 mx-auto mb-2 text-pink-500 opacity-80" aria-hidden="true" />
            {filter === 'unread' ? 'You are all caught up!' : 'No notifications yet.'}
          </div>
        ) : (
          visible.map((notif) => (
            <article
              key={notif.id}
              className={`liquid-glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                !notif.read ? 'border border-pink-400/70 dark:border-pink-400/45' : ''
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-bold text-rose-950 dark:text-pink-50">
                    {notif.title}
                  </h2>
                  {!notif.read && (
                    <span className="text-[11px] font-semibold text-pink-700 dark:text-pink-300">
                      New
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-rose-900/85 dark:text-pink-100/85 leading-relaxed">
                  {notif.message}
                </p>
                <p className="text-[11px] text-rose-700/80 dark:text-pink-300/80 tabular-nums">
                  {new Date(notif.createdAt).toLocaleString([], {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {notif.actionSection && (
                  <button
                    type="button"
                    onClick={async () => {
                      if (!notif.read) await onMarkRead(notif.id);
                      onNavigate(notif.actionSection!);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold whitespace-nowrap"
                  >
                    Open
                  </button>
                )}
                {!notif.read && (
                  <button
                    type="button"
                    onClick={() => onMarkRead(notif.id)}
                    className="px-3 py-1.5 rounded-xl bg-white/80 dark:bg-rose-950/65 border border-rose-200/80 dark:border-pink-400/25 text-xs font-medium text-rose-900 dark:text-pink-100 whitespace-nowrap"
                  >
                    Mark Read
                  </button>
                )}
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
