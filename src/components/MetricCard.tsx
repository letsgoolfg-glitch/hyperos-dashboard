'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
}

export default function MetricCard({
  title,
  value,
  icon: Icon,
  color,
  change,
  changeType = 'neutral',
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="rounded-xl border border-slate-800 bg-dark-card p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-1 text-3xl font-bold text-white">{value}</p>
          {change && (
            <p
              className={`mt-1 text-xs ${
                changeType === 'up'
                  ? 'text-emerald-400'
                  : changeType === 'down'
                  ? 'text-red-400'
                  : 'text-slate-400'
              }`}
            >
              {change}
            </p>
          )}
        </div>
        <div
          className="flex h-12 w-12 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${color}20` }}
        >
          <Icon className="h-6 w-6" style={{ color }} />
        </div>
      </div>
    </motion.div>
  );
}
