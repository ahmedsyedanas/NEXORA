import { useState } from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Download,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Target,
  Percent,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown,
  BarChart3,
  Filter,
} from "lucide-react";

const revenueData = [
  { month: "Jan", revenue: 18000, expenses: 9000 },
  { month: "Feb", revenue: 24000, expenses: 11000 },
  { month: "Mar", revenue: 21000, expenses: 10500 },
  { month: "Apr", revenue: 32000, expenses: 15000 },
  { month: "May", revenue: 28000, expenses: 13000 },
  { month: "Jun", revenue: 39000, expenses: 17000 },
  { month: "Jul", revenue: 35000, expenses: 16000 },
  { month: "Aug", revenue: 46000, expenses: 21000 },
  { month: "Sep", revenue: 42000, expenses: 19000 },
  { month: "Oct", revenue: 54000, expenses: 24000 },
  { month: "Nov", revenue: 49000, expenses: 22000 },
  { month: "Dec", revenue: 65000, expenses: 28000 },
];

const performanceData = [
  { name: "Alex Morgan", deals: 18, revenue: 42000 },
  { name: "Emily Davis", deals: 15, revenue: 36000 },
  { name: "James Wilson", deals: 12, revenue: 29000 },
  { name: "Sophia Lee", deals: 10, revenue: 24000 },
  { name: "Daniel Brown", deals: 8, revenue: 18000 },
];

const sourceData = [
  { name: "Website", value: 38, color: "#2563eb" },
  { name: "Referral", value: 27, color: "#8b5cf6" },
  { name: "Social Media", value: 20, color: "#06b6d4" },
  { name: "Direct", value: 15, color: "#f59e0b" },
];

const funnelData = [
  { stage: "New Leads", value: 850, width: "100%", color: "bg-blue-500" },
  { stage: "Contacted", value: 620, width: "73%", color: "bg-indigo-500" },
  { stage: "Qualified", value: 410, width: "48%", color: "bg-violet-500" },
  { stage: "Proposal", value: 260, width: "31%", color: "bg-purple-500" },
  { stage: "Won", value: 145, width: "17%", color: "bg-emerald-500" },
];

const topDeals = [
  {
    name: "Enterprise Software License",
    company: "Acme Corporation",
    value: 24500,
    status: "Won",
  },
  {
    name: "Annual SaaS Subscription",
    company: "TechFlow Inc.",
    value: 18200,
    status: "Won",
  },
  {
    name: "CRM Implementation",
    company: "Nexus Digital",
    value: 15000,
    status: "In Progress",
  },
  {
    name: "Business Automation",
    company: "Vertex Solutions",
    value: 12800,
    status: "Won",
  },
  {
    name: "Cloud Migration Project",
    company: "Bright Labs",
    value: 9600,
    status: "In Progress",
  },
];

const currency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-white border border-slate-100 shadow-xl rounded-xl p-3">
      <p className="text-xs font-semibold text-slate-500 mb-2">{label}</p>
      {payload.map((item) => (
        <div
          key={item.dataKey}
          className="flex items-center gap-2 text-xs py-1"
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-slate-500">{item.name}:</span>
          <span className="font-bold text-slate-800">
            {currency(item.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

function Reports() {
  const [period, setPeriod] = useState("This Year");
  const [activeTab, setActiveTab] = useState("Revenue");

  const stats = [
    {
      title: "Total Revenue",
      value: "$284,500",
      change: "+18.6%",
      positive: true,
      icon: DollarSign,
      bg: "bg-blue-50",
      color: "text-blue-600",
      description: "Compared to last year",
    },
    {
      title: "Total Customers",
      value: "1,284",
      change: "+12.4%",
      positive: true,
      icon: Users,
      bg: "bg-violet-50",
      color: "text-violet-600",
      description: "Compared to last year",
    },
    {
      title: "Deals Closed",
      value: "145",
      change: "+8.2%",
      positive: true,
      icon: Target,
      bg: "bg-emerald-50",
      color: "text-emerald-600",
      description: "Compared to last year",
    },
    {
      title: "Conversion Rate",
      value: "17.1%",
      change: "-2.4%",
      positive: false,
      icon: Percent,
      bg: "bg-amber-50",
      color: "text-amber-600",
      description: "Compared to last year",
    },
  ];

  const handleExport = () => {
    const rows = [
      ["Deal", "Company", "Value", "Status"],
      ...topDeals.map((deal) => [
        deal.name,
        deal.company,
        deal.value,
        deal.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nexora-sales-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-2">
            <span>Workspace</span>
            <span>/</span>
            <span className="text-blue-600">Reports</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Reports & Analytics
          </h1>

          <p className="text-sm text-slate-500 mt-1.5">
            Get a clear picture of your business performance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <CalendarDays
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="appearance-none pl-9 pr-9 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600"
            >
              <option>This Year</option>
              <option>This Month</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
            <ChevronDown
              size={14}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/20"
          >
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const ChangeIcon = stat.positive ? ArrowUpRight : ArrowDownRight;

          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-3">
                    {stat.value}
                  </h3>
                </div>

                <div
                  className={`w-11 h-11 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <div className="flex items-center gap-1.5 mt-4">
                <span
                  className={`inline-flex items-center text-xs font-semibold ${
                    stat.positive ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  <ChangeIcon size={14} />
                  {stat.change}
                </span>
                <span className="text-xs text-slate-400">
                  {stat.description}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Revenue Overview
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Revenue and expenses throughout the year
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span className="text-xs text-slate-500">Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
              <span className="text-xs text-slate-500">Expenses</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-8 mb-6">
          <div>
            <p className="text-xs text-slate-400">Total revenue</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">$284,500</h3>
            <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
              <TrendingUp size={13} />
              18.6% growth
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Total expenses</p>
            <h3 className="text-2xl font-bold text-slate-700 mt-1">$178,500</h3>
          </div>
        </div>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient
                  id="revenueGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#2563eb" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
                <linearGradient
                  id="expenseGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.16} />
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#edf1f7"
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                tickFormatter={(value) => `$${value / 1000}k`}
                width={45}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#2563eb"
                strokeWidth={2.5}
                fill="url(#revenueGradient)"
              />
              <Area
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke="#a78bfa"
                strokeWidth={2}
                fill="url(#expenseGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Middle Analytics */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Sales Performance */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900">
              Sales Performance
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Revenue generated by team members
            </p>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData} barSize={24}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#edf1f7"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 10 }}
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                  height={55}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 10 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip
                  formatter={(value) => currency(value)}
                  cursor={{ fill: "#f8fafc" }}
                />
                <Bar
                  dataKey="revenue"
                  name="Revenue"
                  fill="#3b82f6"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Sources */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">Lead Sources</h2>
            <p className="text-xs text-slate-400 mt-1">
              Where your leads are coming from
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-2">
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {sourceData.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-5">
              {sourceData.map((source) => (
                <div key={source.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: source.color }}
                      />
                      <span className="text-xs font-medium text-slate-600">
                        {source.name}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-slate-800">
                      {source.value}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${source.value}%`,
                        backgroundColor: source.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Analytics */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Conversion Funnel */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6">
          <div className="mb-7">
            <h2 className="text-lg font-bold text-slate-900">
              Lead Conversion Funnel
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Track leads as they move through your pipeline
            </p>
          </div>

          <div className="space-y-5">
            {funnelData.map((item, index) => (
              <div key={item.stage}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-slate-600">
                    {item.stage}
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    {item.value.toLocaleString()}
                  </span>
                </div>

                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: item.width }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className={`h-full rounded-full ${item.color}`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 p-4 bg-blue-50 rounded-xl flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-blue-700">
                Overall conversion rate
              </p>
              <p className="text-2xl font-bold text-blue-900 mt-1">17.1%</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white text-blue-600 flex items-center justify-center">
              <TrendingUp size={20} />
            </div>
          </div>
        </div>

        {/* Top Deals */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Top Performing Deals
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Highest value opportunities
              </p>
            </div>
            <BarChart3 size={20} className="text-blue-500" />
          </div>

          <div className="divide-y divide-slate-100">
            {topDeals.map((deal, index) => (
              <div
                key={deal.name}
                className="flex items-center gap-3 px-5 sm:px-6 py-4 hover:bg-slate-50/70"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold shrink-0">
                  0{index + 1}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800 truncate">
                    {deal.name}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{deal.company}</p>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-slate-900">
                    {currency(deal.value)}
                  </p>
                  <span
                    className={`text-[10px] font-semibold ${
                      deal.status === "Won"
                        ? "text-emerald-600"
                        : "text-blue-600"
                    }`}
                  >
                    {deal.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="px-6 py-4 border-t border-slate-100">
            <p className="text-xs text-slate-400">
              Showing top 5 deals · Demo workspace
            </p>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-slate-400 pb-2">
        Reports are based on sample demonstration data.
      </div>
    </div>
  );
}

export default Reports;
