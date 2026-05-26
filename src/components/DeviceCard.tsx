'use client';

import { motion } from 'framer-motion';
import { Smartphone, Watch, Tablet, Router, Speaker, Wifi, WifiOff, AlertTriangle } from 'lucide-react';
import { Device } from '@/data/mockData';

const typeIcons: Record<string, any> = {
  Phone: Smartphone,
  Band: Watch,
  Pad: Tablet,
  Router: Router,
  Speaker: Speaker,
};

const statusColors: Record<string, string> = {
  online: 'bg-emerald-400',
  offline: 'bg-red-400',
  warning: 'bg-amber-400',
};

const statusIcons: Record<string, any> = {
  online: Wifi,
  offline: WifiOff,
  warning: AlertTriangle,
};

export default function DeviceCard({ device }: { device: Device }) {
  const Icon = typeIcons[device.type] || Smartphone;
  const StatusIcon = statusIcons[device.status];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4, boxShadow: '0 8px 30px rgba(6,182,212,0.15)' }}
      className="rounded-xl border border-slate-800 bg-dark-card p-5 transition-all"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-white">{device.name}</h3>
            <p className="text-xs text-slate-400">{device.type}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <div className={`h-2.5 w-2.5 rounded-full ${statusColors[device.status]}`} />
          <span className="text-xs capitalize text-slate-400">{device.status}</span>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">IP Address</span>
          <span className="text-white">{device.ip}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Signal</span>
          <span className="text-white">{device.signal}%</span>
        </div>
        {device.battery !== undefined && (
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Battery</span>
            <span className="text-white">{device.battery}%</span>
          </div>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Firmware</span>
          <span className="text-white">{device.firmware}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <StatusIcon className="h-4 w-4 text-slate-400" />
        <span className="text-xs text-slate-400">
          Last seen: {new Date(device.lastSeen).toLocaleTimeString()}
        </span>
      </div>
    </motion.div>
  );
}
