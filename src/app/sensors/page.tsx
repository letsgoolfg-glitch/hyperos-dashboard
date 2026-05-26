'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown, ArrowUp, ArrowDown, Thermometer, Droplets, Battery, Wifi } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import { sensorReadings } from '@/data/mockData';

const PAGE_SIZE = 12;

type SortKey = 'deviceName' | 'temperature' | 'humidity' | 'battery' | 'signal' | 'timestamp';

export default function SensorsPage() {
  const [sortKey, setSortKey] = useState<SortKey>('timestamp');
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);

  const sorted = useMemo(() => {
    return [...sensorReadings].sort((a, b) => {
      let av = a[sortKey];
      let bv = b[sortKey];
      if (typeof av === 'string') {
        return sortAsc ? (av as string).localeCompare(bv as string) : (bv as string).localeCompare(av as string);
      }
      return sortAsc ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });
  }, [sortKey, sortAsc]);

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const paginated = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const SortIcon = ({ column }: { column: SortKey }) => {
    if (sortKey !== column) return <ArrowUpDown className="h-3.5 w-3.5 text-slate-500" />;
    return sortAsc ? (
      <ArrowUp className="h-3.5 w-3.5 text-accent" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-accent" />
    );
  };

  const HeaderCell = ({ column, label, icon: Icon }: { column: SortKey; label: string; icon?: any }) => (
    <th
      className="cursor-pointer pb-3 pr-4 select-none"
      onClick={() => handleSort(column)}
    >
      <div className="flex items-center gap-1.5">
        {Icon && <Icon className="h-3.5 w-3.5 text-slate-500" />}
        {label}
        <SortIcon column={column} />
      </div>
    </th>
  );

  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: 'Sensors' }]} />

      <h1 className="mb-6 text-2xl font-bold text-white">Sensor Data</h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-slate-800 bg-dark-card p-6"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800 text-left text-sm text-slate-400">
                <HeaderCell column="deviceName" label="Device" />
                <HeaderCell column="temperature" label="Temp (°C)" icon={Thermometer} />
                <HeaderCell column="humidity" label="Humidity (%)" icon={Droplets} />
                <HeaderCell column="battery" label="Battery (%)" icon={Battery} />
                <HeaderCell column="signal" label="Signal (%)" icon={Wifi} />
                <HeaderCell column="timestamp" label="Timestamp" />
              </tr>
            </thead>
            <tbody>
              {paginated.map((r) => (
                <tr
                  key={r.id}
                  className="border-b border-slate-800/50 text-sm transition-colors hover:bg-slate-800/30"
                >
                  <td className="py-3 pr-4 text-white">{r.deviceName}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`font-medium ${
                        r.temperature > 40
                          ? 'text-red-400'
                          : r.temperature > 35
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {r.temperature}°C
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-slate-300">{r.humidity}%</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-700">
                        <div
                          className={`h-full rounded-full ${
                            r.battery > 50
                              ? 'bg-emerald-400'
                              : r.battery > 20
                              ? 'bg-amber-400'
                              : 'bg-red-400'
                          }`}
                          style={{ width: `${r.battery}%` }}
                        />
                      </div>
                      <span className="text-slate-300">{r.battery}%</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-700">
                        <div
                          className={`h-full rounded-full ${
                            r.signal > 70
                              ? 'bg-emerald-400'
                              : r.signal > 30
                              ? 'bg-amber-400'
                              : 'bg-red-400'
                          }`}
                          style={{ width: `${r.signal}%` }}
                        />
                      </div>
                      <span className="text-slate-300">{r.signal}%</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-slate-400">
                    {new Date(r.timestamp).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, sorted.length)} of{' '}
            {sorted.length} readings
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-40"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`rounded-lg px-3 py-1.5 text-sm ${
                  p === page
                    ? 'bg-accent text-white'
                    : 'border border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
