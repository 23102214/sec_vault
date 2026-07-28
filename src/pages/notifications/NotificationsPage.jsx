import React from 'react';
import { Bell, CheckCircle, ShieldAlert, Trash2, Check } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { markAsRead, markAllAsRead, clearNotifications } from '../../redux/slices/notificationSlice';
import { formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

export function NotificationsPage() {
  const dispatch = useDispatch();
  const notifications = useSelector((state) => state.notification.notifications);

  return (
    <div className="space-y-6 font-sans max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Security Alert Center</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Real-time Zero-Trust notifications and access approval logs</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              dispatch(markAllAsRead());
              toast.success('Marked all alerts as read.');
            }}
            className="sleek-btn-secondary"
          >
            Mark All Read
          </button>
          <button
            onClick={() => {
              dispatch(clearNotifications());
              toast.error('Cleared notification feed.');
            }}
            className="px-3.5 py-2 bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-500/30 text-xs font-semibold rounded-xl cursor-pointer"
          >
            Clear Feed
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500 sleek-card">
            No active security notifications.
          </div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => dispatch(markAsRead(n.id))}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                !n.read
                  ? 'bg-white dark:bg-slate-900 border-[#0A5BD3]/40 dark:border-blue-500/40 shadow-sm'
                  : 'bg-slate-50/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-75'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/30 flex items-center justify-center text-[#0A5BD3] dark:text-blue-400 flex-shrink-0 mt-0.5">
                  <Bell className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs">{n.title}</h4>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-[#0A5BD3] dark:bg-blue-400 animate-pulse"></span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{n.message}</p>
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 block">{formatDate(n.timestamp)}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
