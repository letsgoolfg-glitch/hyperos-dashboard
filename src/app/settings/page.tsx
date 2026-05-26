'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Shield, Bell, Globe, Monitor, Info } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    name: 'Admin User',
    email: 'admin@xiaomi.com',
    language: 'English',
    timezone: 'Asia/Shanghai',
    notifications: true,
    emailAlerts: true,
    darkMode: true,
    autoRefresh: true,
    refreshInterval: '30',
    alertThreshold: 'critical',
  });

  const handleChange = (field: string, value: string | boolean) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: 'Settings' }]} />

      <h1 className="mb-6 text-2xl font-bold text-white">Settings</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Settings Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 lg:col-span-2"
        >
          {/* Profile Section */}
          <div className="rounded-xl border border-slate-800 bg-dark-card p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <Shield className="h-5 w-5 text-accent" />
              Profile Settings
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Display Name
                </label>
                <input
                  type="text"
                  value={settings.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Language
                </label>
                <select
                  value={settings.language}
                  onChange={(e) => handleChange('language', e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                >
                  <option>English</option>
                  <option>中文</option>
                  <option>日本語</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Timezone
                </label>
                <select
                  value={settings.timezone}
                  onChange={(e) => handleChange('timezone', e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                >
                  <option>Asia/Shanghai</option>
                  <option>America/New_York</option>
                  <option>Europe/London</option>
                  <option>Asia/Tokyo</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="rounded-xl border border-slate-800 bg-dark-card p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <Bell className="h-5 w-5 text-accent" />
              Notifications
            </h2>
            <div className="space-y-4">
              {[
                { key: 'notifications', label: 'Push Notifications', desc: 'Receive real-time alerts on your devices' },
                { key: 'emailAlerts', label: 'Email Alerts', desc: 'Get alert summaries via email' },
                { key: 'autoRefresh', label: 'Auto Refresh', desc: 'Automatically refresh dashboard data' },
                { key: 'darkMode', label: 'Dark Mode', desc: 'Use dark theme (recommended)' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="text-xs text-slate-400">{item.desc}</p>
                  </div>
                  <button
                    onClick={() =>
                      handleChange(item.key, !settings[item.key as keyof typeof settings])
                    }
                    className={`relative h-6 w-11 rounded-full transition-colors ${
                      settings[item.key as keyof typeof settings]
                        ? 'bg-accent'
                        : 'bg-slate-700'
                    }`}
                  >
                    <div
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                        settings[item.key as keyof typeof settings]
                          ? 'translate-x-5.5 left-0.5'
                          : 'left-0.5'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Monitoring */}
          <div className="rounded-xl border border-slate-800 bg-dark-card p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <Monitor className="h-5 w-5 text-accent" />
              Monitoring
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Refresh Interval (seconds)
                </label>
                <input
                  type="number"
                  value={settings.refreshInterval}
                  onChange={(e) => handleChange('refreshInterval', e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Alert Threshold
                </label>
                <select
                  value={settings.alertThreshold}
                  onChange={(e) => handleChange('alertThreshold', e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                >
                  <option value="all">All Severities</option>
                  <option value="warning">Warning & Critical</option>
                  <option value="critical">Critical Only</option>
                </select>
              </div>
            </div>
          </div>

          <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent px-6 py-3 font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl">
            <Save className="h-4 w-4" />
            Save Changes
          </button>
        </motion.div>

        {/* Device Info Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          <div className="rounded-xl border border-slate-800 bg-dark-card p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <Info className="h-5 w-5 text-accent" />
              System Info
            </h2>
            <div className="space-y-3">
              {[
                { label: 'Platform', value: 'HyperOS 2.0' },
                { label: 'Version', value: '2.0.1-stable' },
                { label: 'Build', value: '2026.05.26' },
                { label: 'Kernel', value: '6.1.25-android14' },
                { label: 'Region', value: 'CN / Global' },
                { label: 'License', value: 'Enterprise' },
                { label: 'Max Devices', value: '500' },
                { label: 'API Version', value: 'v3.2' },
              ].map((item) => (
                <div key={item.label} className="flex justify-between">
                  <span className="text-sm text-slate-400">{item.label}</span>
                  <span className="text-sm font-medium text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-dark-card p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <Globe className="h-5 w-5 text-accent" />
              Network Status
            </h2>
            <div className="space-y-3">
              {[
                { label: 'API Endpoint', value: 'api.hyperos.xiaomi.com' },
                { label: 'Latency', value: '12ms' },
                { label: 'Uptime', value: '99.97%' },
                { label: 'Last Sync', value: '2 min ago' },
                { label: 'Data Transfer', value: '2.4 GB today' },
              ].map((item) => (
                <div key={item.label} className="flex justify-between">
                  <span className="text-sm text-slate-400">{item.label}</span>
                  <span className="text-sm font-medium text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-dark-card p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">License</h2>
            <div className="rounded-lg bg-emerald-500/10 p-4">
              <p className="text-sm font-medium text-emerald-400">✓ Active License</p>
              <p className="mt-1 text-xs text-slate-400">
                Valid until Dec 31, 2026
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
