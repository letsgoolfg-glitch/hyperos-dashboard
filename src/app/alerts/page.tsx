'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import { useStore } from '@/store/useStore';

const severityConfig = {
  critical: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    text: 'text-red-400',
    icon: AlertTriangle,
    badge: 'bg-red-500/20 text-red-400',
  },
  warning: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    icon: AlertCircle,
    badge: 'bg-amber-500/20 text-amber-400',
  },
  info: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
    icon: Info,
    badge: 'bg-blue-500/20 text-blue-400',
  },
};

const filters = ['all', 'critical', 'warning', 'info'] as const;

export default function AlertsPage() {
  const { alerts, acknowledgeAlert } = useStore();
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all');

  const filtered = alerts.filter(
    (a) => filter === 'all' || a.severity === filter
  );

  const counts = {
    all: alerts.length,
    critical: alerts.filter((a) => a.severity === 'critical').length,
    warning: alerts.filter((a) => a.severity === 'warning').length,
    info: alerts.filter((a) => a.severity === 'info').length,
  };

  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: 'Alerts' }]} />

      <h1 className="mb-6 text-2xl font-bold text-white">Alerts</h1>

      {/* Filter Tabs */}
      <div className="mb-6 flex gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filter === f
                ? 'bg-accent text-white'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
          </button>
        ))}
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {filtered.map((alert, i) => {
          const config = severityConfig[alert.severity];
          const Icon = config.icon;

          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className={`flex items-center justify-between rounded-xl border ${config.border} ${config.bg} p-4`}
            >
              <div className="flex items-center gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${config.bg}`}>
                  <Icon className={`h-5 w-5 ${config.text}`} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${config.badge}`}
                    >
                      {alert.severity}
                    </span>
                    {alert.status === 'acknowledged' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                        <CheckCircle className="h-3 w-3" />
                        Acknowledged
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-white">{alert.message}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {alert.deviceName} · {new Date(alert.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>

              {alert.status === 'active' && (
                <button
                  onClick={() => acknowledgeAlert(alert.id)}
                  className="rounded-lg border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
                >
                  Acknowledge
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center text-slate-400">
          No alerts matching this filter.
        </div>
      )}
    </DashboardLayout>
  );
}
