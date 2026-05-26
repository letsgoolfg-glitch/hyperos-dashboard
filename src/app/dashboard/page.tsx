'use client';

import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { Smartphone, Activity, Bell, Clock } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import MetricCard from '@/components/MetricCard';
import { metrics, chartData, alerts } from '@/data/mockData';
import { useStore } from '@/store/useStore';

export default function DashboardPage() {
  const { acknowledgeAlert } = useStore();
  const recentAlerts = alerts.slice(0, 5);

  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: 'Dashboard' }]} />

      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 text-2xl font-bold text-white"
      >
        Dashboard Overview
      </motion.h1>

      {/* Metric Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Devices Online"
          value={metrics.devicesOnline}
          icon={Smartphone}
          color="#06B6D4"
          change="+2 from yesterday"
          changeType="up"
        />
        <MetricCard
          title="Total Sensors"
          value={metrics.totalSensors}
          icon={Activity}
          color="#1E40AF"
          change="12 new readings/hr"
          changeType="neutral"
        />
        <MetricCard
          title="Active Alerts"
          value={metrics.activeAlerts}
          icon={Bell}
          color="#F59E0B"
          change="3 critical"
          changeType="down"
        />
        <MetricCard
          title="System Uptime"
          value={metrics.uptime}
          icon={Clock}
          color="#10B981"
          change="Last 30 days"
          changeType="up"
        />
      </div>

      {/* Charts */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Sensor Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-slate-800 bg-dark-card p-6"
        >
          <h2 className="mb-4 text-lg font-semibold text-white">
            Sensor Trend (Temperature & Humidity)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData.sensorTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="#06B6D4"
                strokeWidth={2}
                dot={{ fill: '#06B6D4', r: 4 }}
                activeDot={{ r: 6 }}
                name="Temp (°C)"
              />
              <Line
                type="monotone"
                dataKey="humidity"
                stroke="#1E40AF"
                strokeWidth={2}
                dot={{ fill: '#1E40AF', r: 4 }}
                activeDot={{ r: 6 }}
                name="Humidity (%)"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Device Activity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border border-slate-800 bg-dark-card p-6"
        >
          <h2 className="mb-4 text-lg font-semibold text-white">
            Device Activity (Uptime %)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData.deviceActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} angle={-20} textAnchor="end" height={60} />
              <YAxis stroke="#94A3B8" fontSize={12} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                }}
              />
              <Bar
                dataKey="uptime"
                fill="#06B6D4"
                radius={[4, 4, 0, 0]}
                name="Uptime %"
              />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Alerts Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-xl border border-slate-800 bg-dark-card p-6"
      >
        <h2 className="mb-4 text-lg font-semibold text-white">Recent Alerts</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800 text-left text-sm text-slate-400">
                <th className="pb-3 pr-4">Severity</th>
                <th className="pb-3 pr-4">Device</th>
                <th className="pb-3 pr-4">Message</th>
                <th className="pb-3 pr-4">Time</th>
                <th className="pb-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentAlerts.map((alert) => (
                <tr
                  key={alert.id}
                  className="border-b border-slate-800/50 text-sm"
                >
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                        alert.severity === 'critical'
                          ? 'bg-red-500/20 text-red-400'
                          : alert.severity === 'warning'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {alert.severity}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-white">{alert.deviceName}</td>
                  <td className="py-3 pr-4 text-slate-300">{alert.message}</td>
                  <td className="py-3 pr-4 text-slate-400">
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="py-3">
                    {alert.status === 'active' ? (
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="rounded-lg bg-accent/20 px-3 py-1 text-xs font-medium text-accent hover:bg-accent/30"
                      >
                        Acknowledge
                      </button>
                    ) : (
                      <span className="text-xs text-slate-500">Acknowledged</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
