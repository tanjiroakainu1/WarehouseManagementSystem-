import { useMemo } from 'react';
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart,
  Legend, Line, Pie, PieChart, PolarAngleAxis, PolarGrid, Radar, RadarChart,
  RadialBar, RadialBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardBody, CardHeader } from '@/components/ui';
import { warehouseManagerNav } from '@/lib/constants';
import {
  getAnalyticsKpis,
  getFulfillmentTrend,
  getInventoryByCategory,
  getMovementHealth,
  getOrderPipelineChart,
  getTaskStatusChart,
  getTopProductsByStock,
  getWeeklyThroughput,
} from '@/lib/warehouseAnalytics';
import { useWmsData } from '@/hooks/useWmsData';
import { formatMoney } from '@/lib/utils';
import type { WmsState } from '@/types';

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur">
      {label && <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>}
      {payload.map((p) => (
        <p key={p.name} className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
          {p.name}: {typeof p.value === 'number' && p.name.toLowerCase().includes('revenue') ? formatMoney(p.value) : p.value}
        </p>
      ))}
    </div>
  );
}

function KpiTile({ label, value, sub, gradient }: { label: string; value: string; sub: string; gradient: string }) {
  return (
    <div className={`relative min-w-0 overflow-hidden rounded-2xl p-4 text-white shadow-lg sm:p-5 ${gradient}`}>
      <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/10 sm:h-24 sm:w-24" />
      <p className="text-[10px] font-semibold uppercase tracking-wider opacity-80 sm:text-xs">{label}</p>
      <p className="mt-1 truncate text-2xl font-extrabold sm:mt-2 sm:text-3xl">{value}</p>
      <p className="mt-1 line-clamp-2 text-[10px] opacity-75 sm:text-xs">{sub}</p>
    </div>
  );
}

function ChartCard({ title, subtitle, children, className = '' }: { title: string; subtitle?: string; children: React.ReactNode; className?: string }) {
  return (
    <Card className={`min-w-0 overflow-hidden ${className}`}>
      <CardHeader title={title} action={subtitle ? <span className="hidden text-xs font-medium text-orange-400 sm:inline">{subtitle}</span> : undefined} />
      <CardBody className="pt-2">
        <div className="h-[240px] w-full min-w-0 sm:h-[280px] md:h-[320px]">{children}</div>
      </CardBody>
    </Card>
  );
}

function buildState(data: ReturnType<typeof useWmsData>): WmsState {
  return {
    users: data.users,
    suppliers: data.suppliers,
    products: data.products,
    locations: data.locations,
    inventory: data.inventory,
    purchaseRequests: data.purchaseRequests,
    purchaseOrders: data.purchaseOrders,
    purchaseOrderItems: data.purchaseOrderItems,
    receivingRecords: data.receivingRecords,
    receivingItems: data.receivingItems,
    damagedGoods: data.damagedGoods,
    stockMovements: data.stockMovements,
    stockAdjustments: data.stockAdjustments,
    stockAudits: data.stockAudits,
    stockAuditItems: data.stockAuditItems,
    tasks: data.tasks,
    orders: data.orders,
    orderItems: data.orderItems,
    shipments: data.shipments,
    supplierInvoices: data.supplierInvoices,
    auditLogs: data.auditLogs,
    notifications: data.notifications,
    backupLogs: data.backupLogs,
    settings: data.settings,
    currentUserId: data.currentUserId,
    nextIds: data.nextIds,
  };
}

export default function WarehouseManagerAnalytics() {
  const data = useWmsData();

  const charts = useMemo(() => {
    const state = buildState(data);
    return {
      kpis: getAnalyticsKpis(state),
      pipeline: getOrderPipelineChart(state),
      tasks: getTaskStatusChart(state),
      categories: getInventoryByCategory(state),
      weekly: getWeeklyThroughput(state),
      fulfillment: getFulfillmentTrend(state),
      movements: getMovementHealth(state),
      topProducts: getTopProductsByStock(state),
    };
  }, [
    data.orders, data.tasks, data.products, data.inventory, data.receivingRecords,
    data.shipments, data.stockMovements, data.purchaseOrders,
  ]);

  const radarData = useMemo(() => [
    { metric: 'Orders', score: data.orders.length * 15 },
    { metric: 'Tasks', score: charts.kpis.taskCompletion },
    { metric: 'Fulfillment', score: charts.kpis.fulfillmentRate },
    { metric: 'Stock Health', score: Math.max(0, 100 - data.stats.lowStock * 20) },
    { metric: 'Receiving', score: Math.min(100, data.receivingRecords.length * 25) },
    { metric: 'Shipments', score: Math.min(100, data.shipments.length * 30) },
  ], [data, charts.kpis]);

  return (
    <ProtectedRoute roles={['warehouse_manager']}>
      <AppLayout navItems={warehouseManagerNav} title="Analytics">
        <div className="mb-4 overflow-hidden rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-600 to-orange-800 p-4 text-white shadow-lg sm:mb-6 sm:p-6">
          <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-100 sm:text-xs">Operations Analytics</p>
              <h2 className="mt-1 text-xl font-extrabold sm:mt-2 sm:text-2xl lg:text-3xl">Warehouse Performance Intelligence</h2>
              <p className="mt-2 max-w-xl text-xs text-orange-100 sm:text-sm">
                Real-time charts powered by shared warehouse data — orders, inventory, tasks, and fulfillment pipelines.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Synced from localStorage
            </div>
          </div>
        </div>

        <div className="wms-stat-grid-4">
          <KpiTile label="Total Revenue" value={formatMoney(charts.kpis.totalRevenue)} sub="All customer orders" gradient="bg-gradient-to-br from-orange-400 to-orange-700" />
          <KpiTile label="Fulfillment Rate" value={`${charts.kpis.fulfillmentRate}%`} sub="Shipped + delivered" gradient="bg-gradient-to-br from-amber-400 to-orange-600" />
          <KpiTile label="Avg Order Value" value={formatMoney(charts.kpis.avgOrder)} sub="Per order in pipeline" gradient="bg-gradient-to-br from-orange-500 to-orange-700" />
          <KpiTile label="Task Completion" value={`${charts.kpis.taskCompletion}%`} sub="Completed vs assigned" gradient="bg-gradient-to-br from-orange-400 to-orange-800" />
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 sm:mb-6 sm:gap-6 xl:grid-cols-3">
          <ChartCard title="Weekly Throughput" subtitle="Orders · Receipts · Shipments" className="xl:col-span-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charts.weekly} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradOrders" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="gradReceipts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="gradShipments" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} allowDecimals={false} />
                <Tooltip content={<ChartTooltip />} />
                <Legend />
                <Area type="monotone" dataKey="orders" name="Orders" stroke="#2563eb" fill="url(#gradOrders)" strokeWidth={2} />
                <Area type="monotone" dataKey="receipts" name="Receipts" stroke="#059669" fill="url(#gradReceipts)" strokeWidth={2} />
                <Area type="monotone" dataKey="shipments" name="Shipments" stroke="#7c3aed" fill="url(#gradShipments)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Operations Radar" subtitle="Health score by area">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%">
                <PolarGrid stroke="#cbd5e1" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: '#475569' }} />
                <Radar name="Score" dataKey="score" stroke="#2563eb" fill="#3b82f6" fillOpacity={0.35} strokeWidth={2} />
                <Tooltip content={<ChartTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 sm:mb-6 sm:gap-6 lg:grid-cols-2">
          <ChartCard title="Order Pipeline" subtitle="By fulfillment stage">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={charts.pipeline}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={105}
                  paddingAngle={4}
                  dataKey="value"
                  nameKey="name"
                  label={({ name, value }) => `${name} (${value})`}
                >
                  {charts.pipeline.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} stroke="white" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Task Workload" subtitle="Team assignment status">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={charts.tasks} startAngle={180} endAngle={0}>
                <RadialBar background dataKey="value" cornerRadius={8}>
                  {charts.tasks.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </RadialBar>
                <Legend iconType="circle" />
                <Tooltip content={<ChartTooltip />} />
              </RadialBarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 sm:mb-6 sm:gap-6 lg:grid-cols-2">
          <ChartCard title="Stock by Category" subtitle="Units on hand">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.categories} barSize={36}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="units" name="Units" radius={[8, 8, 0, 0]}>
                  {charts.categories.map((entry) => (
                    <Cell key={entry.category} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Top Products vs Reorder" subtitle="Red = low stock">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={charts.topProducts}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} interval={0} angle={-12} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip content={<ChartTooltip />} />
                <Legend />
                <Bar dataKey="stock" name="On Hand" radius={[6, 6, 0, 0]}>
                  {charts.topProducts.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
                <Line type="monotone" dataKey="reorder" name="Reorder Level" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
          <ChartCard title="Revenue Accumulation" subtitle="Order pipeline value" className="lg:col-span-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charts.fulfillment}>
                <defs>
                  <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="order" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(v) => `$${v}`} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="cumulative" name="Revenue" stroke="#4f46e5" fill="url(#gradRevenue)" strokeWidth={3} />
                <Line type="monotone" dataKey="amount" name="Order Value" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Movement Approvals" subtitle="Transfer health">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={charts.movements} cx="50%" cy="50%" outerRadius={95} dataKey="value" nameKey="name" label>
                  {charts.movements.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} stroke="white" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </AppLayout>
    </ProtectedRoute>
  );
}
