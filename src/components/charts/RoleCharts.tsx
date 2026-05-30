import { useMemo } from 'react';
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import type { Role } from '@/types';
import { useWmsData } from '@/hooks/useWmsData';
import { getRoleCharts } from '@/lib/roleAnalytics';
import { CANDY_CHART } from '@/lib/chartTheme';
import { Card, CardBody } from '@/components/ui';
import { formatMoney } from '@/lib/utils';

function CandyTooltip({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="max-w-[90vw] rounded-xl border border-orange-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur sm:px-4 sm:py-3">
      {label && <p className="mb-1 text-[10px] font-bold uppercase text-orange-600 sm:text-xs">{label}</p>}
      {payload.map((p) => (
        <p key={p.name} className="text-xs font-semibold text-slate-800 sm:text-sm">
          <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: p.color }} />
          {p.name}: {p.value > 100 && p.name !== 'value' ? (p.value >= 50 ? formatMoney(p.value) : p.value) : p.value}
        </p>
      ))}
    </div>
  );
}

function ChartShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-2xl border border-orange-100 bg-white/80 p-3 shadow-md shadow-orange-100/50 sm:p-4">
      <h4 className="mb-2 truncate text-xs font-bold text-orange-800 sm:mb-3 sm:text-sm">{title}</h4>
      <div className="h-[200px] w-full min-w-0 sm:h-[220px]">{children}</div>
    </div>
  );
}

export function RoleCharts({ role }: { role: Role }) {
  const data = useWmsData();

  const charts = useMemo(() => {
    if (!data.currentUser) return null;
    const state = {
      users: data.users, suppliers: data.suppliers, products: data.products,
      locations: data.locations, inventory: data.inventory,
      purchaseRequests: data.purchaseRequests, purchaseOrders: data.purchaseOrders,
      purchaseOrderItems: data.purchaseOrderItems, receivingRecords: data.receivingRecords,
      receivingItems: data.receivingItems, damagedGoods: data.damagedGoods,
      stockMovements: data.stockMovements, stockAdjustments: data.stockAdjustments,
      stockAudits: data.stockAudits, stockAuditItems: data.stockAuditItems,
      tasks: data.tasks, orders: data.orders, orderItems: data.orderItems,
      shipments: data.shipments, supplierInvoices: data.supplierInvoices,
      auditLogs: data.auditLogs, notifications: data.notifications,
      backupLogs: data.backupLogs, settings: data.settings,
      currentUserId: data.currentUserId, nextIds: data.nextIds,
    };
    return getRoleCharts(role, state, data.currentUser);
  }, [role, data]);

  if (!charts || (!charts.donut.length && !charts.bars.length)) return null;

  const areaKey = charts.area[0] && 'orders' in charts.area[0] ? 'orders' : 'value';
  const hasMultiArea = charts.area[0] && 'orders' in charts.area[0];
  const areaData = charts.area as Record<string, string | number>[];

  return (
    <Card className="mt-4 overflow-hidden border-orange-200 shadow-lg shadow-orange-200/50 sm:mt-6">
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-white sm:px-5 sm:py-4">
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-90 sm:text-xs">Live Charts</p>
        <h3 className="text-base font-extrabold sm:text-lg">{charts.title}</h3>
        <p className="text-xs opacity-90 sm:text-sm">{charts.subtitle}</p>
      </div>
      <CardBody className="bg-gradient-to-b from-orange-50/50 to-white">
        <div className="wms-chart-grid">
          {charts.donut.length > 0 && (
            <ChartShell title="Distribution">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={charts.donut} cx="50%" cy="50%" innerRadius="45%" outerRadius="70%" paddingAngle={3} dataKey="value" nameKey="name">
                    {charts.donut.map((e) => <Cell key={e.name} fill={e.fill} stroke="#fff" strokeWidth={2} />)}
                  </Pie>
                  <Tooltip content={<CandyTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </ChartShell>
          )}
          {charts.bars.length > 0 && (
            <ChartShell title="Breakdown">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts.bars} margin={{ top: 5, right: 5, left: -20, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#fed7aa" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#9a3412' }} interval={0} angle={-25} textAnchor="end" height={45} />
                  <YAxis tick={{ fontSize: 9, fill: '#9a3412' }} width={30} />
                  <Tooltip content={<CandyTooltip />} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {charts.bars.map((e, i) => <Cell key={e.name} fill={e.fill ?? CANDY_CHART.palette[i % CANDY_CHART.palette.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartShell>
          )}
          {charts.area.length > 0 && (
            <ChartShell title="Trend">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={areaData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <defs>
                    <linearGradient id="candyArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={CANDY_CHART.primary} stopOpacity={0.5} />
                      <stop offset="100%" stopColor={CANDY_CHART.peach} stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#fed7aa" />
                  <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#9a3412' }} />
                  <YAxis tick={{ fontSize: 9, fill: '#9a3412' }} width={30} allowDecimals={false} />
                  <Tooltip content={<CandyTooltip />} />
                  {hasMultiArea ? (
                    <>
                      <Area type="monotone" dataKey="orders" name="Orders" stroke={CANDY_CHART.primary} fill="url(#candyArea)" strokeWidth={2} />
                      <Area type="monotone" dataKey="receipts" name="Receipts" stroke={CANDY_CHART.secondary} fillOpacity={0.2} strokeWidth={2} />
                      <Area type="monotone" dataKey="shipments" name="Shipments" stroke={CANDY_CHART.tertiary} fillOpacity={0.2} strokeWidth={2} />
                      <Legend wrapperStyle={{ fontSize: '10px' }} />
                    </>
                  ) : (
                    <Area type="monotone" dataKey={areaKey} name="Count" stroke={CANDY_CHART.primary} fill="url(#candyArea)" strokeWidth={2} />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </ChartShell>
          )}
        </div>
      </CardBody>
    </Card>
  );
}
