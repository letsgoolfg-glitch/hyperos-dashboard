export type DeviceType = 'Phone' | 'Band' | 'Pad' | 'Router' | 'Speaker';
export type DeviceStatus = 'online' | 'offline' | 'warning';
export type AlertSeverity = 'critical' | 'warning' | 'info';
export type AlertStatus = 'active' | 'acknowledged';

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  status: DeviceStatus;
  ip: string;
  mac: string;
  firmware: string;
  lastSeen: string;
  battery?: number;
  signal: number;
}

export interface SensorReading {
  id: string;
  deviceId: string;
  deviceName: string;
  temperature: number;
  humidity: number;
  battery: number;
  signal: number;
  timestamp: string;
}

export interface Alert {
  id: string;
  deviceId: string;
  deviceName: string;
  severity: AlertSeverity;
  message: string;
  timestamp: string;
  status: AlertStatus;
}

export const devices: Device[] = [
  { id: 'DEV-001', name: 'Mi 14 Ultra', type: 'Phone', status: 'online', ip: '192.168.1.101', mac: 'A4:B1:C2:D3:E4:F1', firmware: 'HyperOS 2.0.1', lastSeen: '2026-05-26T13:30:00Z', battery: 87, signal: 95 },
  { id: 'DEV-002', name: 'Xiaomi Band 9 Pro', type: 'Band', status: 'online', ip: '192.168.1.102', mac: 'A4:B1:C2:D3:E4:F2', firmware: 'HyperOS 1.5.3', lastSeen: '2026-05-26T13:28:00Z', battery: 62, signal: 88 },
  { id: 'DEV-003', name: 'Xiaomi Pad 7 Pro', type: 'Pad', status: 'online', ip: '192.168.1.103', mac: 'A4:B1:C2:D3:E4:F3', firmware: 'HyperOS 2.0.0', lastSeen: '2026-05-26T13:25:00Z', battery: 45, signal: 92 },
  { id: 'DEV-004', name: 'Xiaomi Router BE7000', type: 'Router', status: 'online', ip: '192.168.1.1', mac: 'A4:B1:C2:D3:E4:F4', firmware: 'MiWiFi 4.0.2', lastSeen: '2026-05-26T13:31:00Z', signal: 100 },
  { id: 'DEV-005', name: 'Xiaomi Sound Pro', type: 'Speaker', status: 'warning', ip: '192.168.1.104', mac: 'A4:B1:C2:D3:E4:F5', firmware: 'HyperOS 1.2.1', lastSeen: '2026-05-26T12:45:00Z', signal: 55 },
  { id: 'DEV-006', name: 'Redmi Note 14 Pro', type: 'Phone', status: 'online', ip: '192.168.1.105', mac: 'A4:B1:C2:D3:E4:F6', firmware: 'HyperOS 2.0.1', lastSeen: '2026-05-26T13:29:00Z', battery: 73, signal: 91 },
  { id: 'DEV-007', name: 'Mi Smart Band 9', type: 'Band', status: 'offline', ip: '192.168.1.106', mac: 'A4:B1:C2:D3:E4:F7', firmware: 'HyperOS 1.5.2', lastSeen: '2026-05-26T08:12:00Z', battery: 12, signal: 0 },
  { id: 'DEV-008', name: 'Xiaomi Router AX6000', type: 'Router', status: 'online', ip: '192.168.1.2', mac: 'A4:B1:C2:D3:E4:F8', firmware: 'MiWiFi 3.9.8', lastSeen: '2026-05-26T13:31:00Z', signal: 100 },
];

function generateSensorReadings(): SensorReading[] {
  const readings: SensorReading[] = [];
  const devicePairs = [
    { id: 'DEV-001', name: 'Mi 14 Ultra', baseTemp: 32, baseHum: 45, baseBat: 87, baseSig: 95 },
    { id: 'DEV-002', name: 'Xiaomi Band 9 Pro', baseTemp: 28, baseHum: 50, baseBat: 62, baseSig: 88 },
    { id: 'DEV-003', name: 'Xiaomi Pad 7 Pro', baseTemp: 34, baseHum: 42, baseBat: 45, baseSig: 92 },
    { id: 'DEV-004', name: 'Xiaomi Router BE7000', baseTemp: 41, baseHum: 30, baseBat: 100, baseSig: 100 },
    { id: 'DEV-005', name: 'Xiaomi Sound Pro', baseTemp: 29, baseHum: 48, baseBat: 80, baseSig: 55 },
    { id: 'DEV-006', name: 'Redmi Note 14 Pro', baseTemp: 31, baseHum: 46, baseBat: 73, baseSig: 91 },
    { id: 'DEV-007', name: 'Mi Smart Band 9', baseTemp: 26, baseHum: 55, baseBat: 12, baseSig: 0 },
    { id: 'DEV-008', name: 'Xiaomi Router AX6000', baseTemp: 39, baseHum: 32, baseBat: 100, baseSig: 100 },
  ];

  let count = 0;
  for (let hour = 0; hour < 8; hour++) {
    for (const dev of devicePairs) {
      const noise = () => (Math.random() - 0.5) * 4;
      const ts = new Date(2026, 4, 26, 6 + hour, Math.floor(Math.random() * 60), 0);
      readings.push({
        id: `SR-${String(++count).padStart(3, '0')}`,
        deviceId: dev.id,
        deviceName: dev.name,
        temperature: Math.round((dev.baseTemp + noise()) * 10) / 10,
        humidity: Math.round((dev.baseHum + noise() * 2) * 10) / 10,
        battery: Math.max(0, Math.min(100, Math.round(dev.baseBat - hour * 1.5 + noise()))),
        signal: Math.max(0, Math.min(100, Math.round(dev.baseSig + noise()))),
        timestamp: ts.toISOString(),
      });
    }
  }
  return readings;
}

export const sensorReadings: SensorReading[] = generateSensorReadings();

export const alerts: Alert[] = [
  { id: 'ALT-001', deviceId: 'DEV-005', deviceName: 'Xiaomi Sound Pro', severity: 'warning', message: 'Weak Wi-Fi signal detected (55%)', timestamp: '2026-05-26T12:45:00Z', status: 'active' },
  { id: 'ALT-002', deviceId: 'DEV-007', deviceName: 'Mi Smart Band 9', severity: 'critical', message: 'Device offline — battery critically low (12%)', timestamp: '2026-05-26T08:12:00Z', status: 'active' },
  { id: 'ALT-003', deviceId: 'DEV-004', deviceName: 'Xiaomi Router BE7000', severity: 'warning', message: 'CPU temperature high (41°C)', timestamp: '2026-05-26T11:30:00Z', status: 'acknowledged' },
  { id: 'ALT-004', deviceId: 'DEV-003', deviceName: 'Xiaomi Pad 7 Pro', severity: 'warning', message: 'Battery below 50% threshold', timestamp: '2026-05-26T10:15:00Z', status: 'active' },
  { id: 'ALT-005', deviceId: 'DEV-001', deviceName: 'Mi 14 Ultra', severity: 'info', message: 'Firmware update available (v2.0.2)', timestamp: '2026-05-26T09:00:00Z', status: 'active' },
  { id: 'ALT-006', deviceId: 'DEV-002', deviceName: 'Xiaomi Band 9 Pro', severity: 'info', message: 'Sync completed successfully', timestamp: '2026-05-26T07:30:00Z', status: 'acknowledged' },
  { id: 'ALT-007', deviceId: 'DEV-008', deviceName: 'Xiaomi Router AX6000', severity: 'info', message: 'New device connected to network', timestamp: '2026-05-26T13:00:00Z', status: 'active' },
  { id: 'ALT-008', deviceId: 'DEV-006', deviceName: 'Redmi Note 14 Pro', severity: 'warning', message: 'Storage usage above 85%', timestamp: '2026-05-26T11:00:00Z', status: 'active' },
  { id: 'ALT-009', deviceId: 'DEV-004', deviceName: 'Xiaomi Router BE7000', severity: 'critical', message: 'DNS resolution failures detected', timestamp: '2026-05-26T12:00:00Z', status: 'acknowledged' },
  { id: 'ALT-010', deviceId: 'DEV-005', deviceName: 'Xiaomi Sound Pro', severity: 'info', message: 'Bluetooth firmware update available', timestamp: '2026-05-26T06:45:00Z', status: 'active' },
  { id: 'ALT-011', deviceId: 'DEV-003', deviceName: 'Xiaomi Pad 7 Pro', severity: 'info', message: 'Screen time report ready', timestamp: '2026-05-26T08:00:00Z', status: 'acknowledged' },
  { id: 'ALT-012', deviceId: 'DEV-001', deviceName: 'Mi 14 Ultra', severity: 'warning', message: 'App crash detected in background process', timestamp: '2026-05-26T10:45:00Z', status: 'active' },
  { id: 'ALT-013', deviceId: 'DEV-002', deviceName: 'Xiaomi Band 9 Pro', severity: 'info', message: 'Heart rate sensor recalibrated', timestamp: '2026-05-26T07:15:00Z', status: 'acknowledged' },
  { id: 'ALT-014', deviceId: 'DEV-008', deviceName: 'Xiaomi Router AX6000', severity: 'warning', message: '2.4GHz channel congestion detected', timestamp: '2026-05-26T11:45:00Z', status: 'active' },
  { id: 'ALT-015', deviceId: 'DEV-006', deviceName: 'Redmi Note 14 Pro', severity: 'info', message: 'Scheduled backup completed', timestamp: '2026-05-26T05:00:00Z', status: 'acknowledged' },
  { id: 'ALT-016', deviceId: 'DEV-007', deviceName: 'Mi Smart Band 9', severity: 'critical', message: 'Connection lost — out of range', timestamp: '2026-05-26T08:10:00Z', status: 'active' },
  { id: 'ALT-017', deviceId: 'DEV-004', deviceName: 'Xiaomi Router BE7000', severity: 'info', message: 'QoS settings auto-optimized', timestamp: '2026-05-26T09:30:00Z', status: 'acknowledged' },
  { id: 'ALT-018', deviceId: 'DEV-001', deviceName: 'Mi 14 Ultra', severity: 'info', message: 'Battery optimization mode activated', timestamp: '2026-05-26T12:15:00Z', status: 'active' },
  { id: 'ALT-019', deviceId: 'DEV-005', deviceName: 'Xiaomi Sound Pro', severity: 'critical', message: 'Speaker driver error — restarting audio service', timestamp: '2026-05-26T13:10:00Z', status: 'active' },
  { id: 'ALT-020', deviceId: 'DEV-003', deviceName: 'Xiaomi Pad 7 Pro', severity: 'warning', message: 'Overheating detected — throttling CPU', timestamp: '2026-05-26T12:30:00Z', status: 'active' },
  { id: 'ALT-021', deviceId: 'DEV-006', deviceName: 'Redmi Note 14 Pro', severity: 'info', message: 'Security scan completed — no threats', timestamp: '2026-05-26T06:00:00Z', status: 'acknowledged' },
  { id: 'ALT-022', deviceId: 'DEV-002', deviceName: 'Xiaomi Band 9 Pro', severity: 'warning', message: 'Step counter sensor drift detected', timestamp: '2026-05-26T10:30:00Z', status: 'active' },
];

export const chartData = {
  sensorTrend: [
    { time: '06:00', temperature: 28.2, humidity: 48 },
    { time: '07:00', temperature: 29.1, humidity: 46 },
    { time: '08:00', temperature: 30.5, humidity: 44 },
    { time: '09:00', temperature: 31.8, humidity: 42 },
    { time: '10:00', temperature: 33.2, humidity: 40 },
    { time: '11:00', temperature: 34.1, humidity: 38 },
    { time: '12:00', temperature: 35.0, humidity: 36 },
    { time: '13:00', temperature: 34.5, humidity: 37 },
  ],
  deviceActivity: [
    { name: 'Mi 14 Ultra', uptime: 98 },
    { name: 'Band 9 Pro', uptime: 95 },
    { name: 'Pad 7 Pro', uptime: 92 },
    { name: 'Router BE7000', uptime: 99 },
    { name: 'Sound Pro', uptime: 78 },
    { name: 'Redmi Note 14', uptime: 96 },
    { name: 'Smart Band 9', uptime: 45 },
    { name: 'Router AX6000', uptime: 99 },
  ],
};

export const metrics = {
  devicesOnline: 6,
  totalSensors: 64,
  activeAlerts: 14,
  uptime: '98.7%',
};
