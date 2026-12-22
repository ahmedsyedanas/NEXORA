import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Target,
  DollarSign,
  TrendingUp,
  MoreHorizontal,
  ArrowRight,
  CalendarDays,
  Clock3,
  Plus,
  CheckCircle2,
  Circle,
  BriefcaseBusiness,
  ChevronDown,
} from "lucide-react";

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const revenueData = [
  { month: "Jan", revenue: 18000, expenses: 11000 },
  { month: "Feb", revenue: 22000, expenses: 14000 },
  { month: "Mar", revenue: 19500, expenses: 12000 },
  { month: "Apr", revenue: 28000, expenses: 16000 },
  { month: "May", revenue: 25000, expenses: 15000 },
  { month: "Jun", revenue: 34000, expenses: 19000 },
  { month: "Jul", revenue: 31000, expenses: 18000 },
  { month: "Aug", revenue: 39000, expenses: 22000 },
  { month: "Sep", revenue: 35000, expenses: 20000 },
  { month: "Oct", revenue: 44000, expenses: 24000 },
  { month: "Nov", revenue: 41000, expenses: 23000 },
  { month: "Dec", revenue: 52000, expenses: 27000 },
];

const deals = [
  {
    name: "Website Redesign",
    company: "Acme Corporation",
    amount: "$12,500",
    status: "Negotiation",
    color: "amber",
    initials: "AC",
    avatar: "bg-blue-100 text-blue-700",
  },
  {
    name: "Mobile Application",
    company: "TechNova Inc.",
    amount: "$24,800",
    status: "Proposal",
    color: "blue",
    initials: "TN",
    avatar: "bg-violet-100 text-violet-700",
  },
  {
    name: "Enterprise Software",
    company: "Global Systems",
    amount: "$18,200",
    status: "Won",
    color: "emerald",
    initials: "GS",
    avatar: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Marketing Platform",
    company: "Bright Solutions",
    amount: "$8,400",
    status: "Discovery",
    color: "slate",
    initials: "BS",
    avatar: "bg-orange-100 text-orange-700",
  },
];

const activities = [
  {
    name: "Sarah Johnson",
    action: "created a new deal",
    target: "Website Redesign",
    time: "12 minutes ago",
    initials: "SJ",
    color: "bg-blue-100 text-blue-700",
    icon: BriefcaseBusiness,
  },
  {
    name: "Michael Chen",
    action: "added a new contact",
    target: "David Wilson",
    time: "45 minutes ago",
    initials: "MC",
    color: "bg-violet-100 text-violet-700",
    icon: Users,
  },
  {
    name: "Emily Davis",
    action: "completed a task",
    target: "Client Follow-up",
    time: "2 hours ago",
    initials: "ED",
    color: "bg-emerald-100 text-emerald-700",
    icon: CheckCircle2,
  },
];

const tasks = [
  {
    title: "Follow up with Acme Corporation",
    time: "10:30 AM",
    priority: "High",
    color: "text-red-600 bg-red-50",
  },
  {
    title: "Prepare project proposal",
    time: "01:00 PM",
    priority: "Medium",
    color: "text-amber-600 bg-amber-50",
  },
  {
    title: "Review monthly performance",
    time: "03:30 PM",
    priority: "Low",
    color: "text-blue-600 bg-blue-50",
  },
];

const pipelineData = [
  { name: "Won", value: 42, color: "#2563eb" },
  { name: "Proposal", value: 28, color: "#8b5cf6" },
  { name: "Negotiation", value: 18, color: "#f59e0b" },
  { name: "Discovery", value: 12, color: "#cbd5e1" },
];

const stats = [
  {
    title: "Total Revenue",
    value: "$128,450",
    change: "+12.8%",
    positive: true,
    icon: DollarSign,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    description: "vs. last month",
  },
  {
    title: "Total Contacts",
    value: "2,845",
    change: "+8.2%",
    positive: true,
    icon: Users,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    description: "vs. last month",
  },
  {
    title: "Active Leads",
    value: "486",
    change: "+4.3%",
    positive: true,
    icon: Target,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    description: "vs. last month",
  },
  {
    title: "Conversion Rate",
    value: "24.8%",
    change: "-1.2%",
    positive: false,
    icon: TrendingUp,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    description: "vs. last month",
  },
];

const translations = {
  de: {
    businessOverview: "Geschäftsübersicht",
    greeting: "Guten Tag, Admin",
    welcome: "Hier sehen Sie, was heute in Ihrem Unternehmen passiert.",
    last12Months: "Letzte 12 Monate",
    addNew: "Neu hinzufügen",
    totalRevenue: "Gesamtumsatz",
    totalContacts: "Kontakte insgesamt",
    activeLeads: "Aktive Interessenten",
    conversionRate: "Konversionsrate",
    lastMonth: "gegenüber dem Vormonat",
    revenueAnalytics: "Umsatzanalyse",
    revenueExpenses: "Umsatz- und Ausgabenübersicht",
    revenue: "Umsatz",
    expenses: "Ausgaben",
    comparedPrevious: "gegenüber dem vorherigen Zeitraum",
    salesPipeline: "Vertriebspipeline",
    dealsByStage: "Geschäfte nach aktueller Phase",
    totalDeals: "Geschäfte insgesamt",
    won: "Gewonnen",
    proposal: "Angebot",
    negotiation: "Verhandlung",
    discovery: "Erstgespräch",
    recentDeals: "Aktuelle Geschäfte",
    latestOpportunities: "Ihre neuesten Verkaufschancen",
    viewAll: "Alle anzeigen",
    dealName: "GESCHÄFT",
    company: "UNTERNEHMEN",
    amount: "BETRAG",
    status: "STATUS",
    todaysTasks: "Heutige Aufgaben",
    upcomingPriorities: "Ihre nächsten Prioritäten",
    high: "Hoch",
    medium: "Mittel",
    low: "Niedrig",
    viewAllTasks: "Alle Aufgaben anzeigen",
    recentActivity: "Letzte Aktivitäten",
    teamUpdates: "Neueste Aktivitäten Ihres Teams",
    viewActivity: "Aktivitäten ansehen",
    createdDeal: "hat ein neues Geschäft erstellt",
    addedContact: "hat einen neuen Kontakt hinzugefügt",
    completedTask: "hat eine Aufgabe abgeschlossen",
    minutesAgo: "Minuten",
    minuteAgo: "Minute",
    hoursAgo: "Stunden",
    hourAgo: "Stunde",
    followUp: "Rückmeldung bei Acme Corporation",
    prepareProposal: "Projektangebot vorbereiten",
    reviewPerformance: "Monatliche Leistung überprüfen",
    websiteRedesign: "Website-Redesign",
    mobileApplication: "Mobile Anwendung",
    enterpriseSoftware: "Unternehmenssoftware",
    marketingPlatform: "Marketingplattform",
    clientFollowUp: "Kundenrückmeldung",
  },
  en: {
    businessOverview: "Business overview",
    greeting: "Good afternoon, Admin",
    welcome: "Here's what's happening with your business today.",
    last12Months: "Last 12 months",
    addNew: "Add New",
    totalRevenue: "Total Revenue",
    totalContacts: "Total Contacts",
    activeLeads: "Active Leads",
    conversionRate: "Conversion Rate",
    lastMonth: "vs. last month",
    revenueAnalytics: "Revenue Analytics",
    revenueExpenses: "Revenue and expenses overview",
    revenue: "Revenue",
    expenses: "Expenses",
    comparedPrevious: "compared to previous period",
    salesPipeline: "Sales Pipeline",
    dealsByStage: "Deals by current stage",
    totalDeals: "Total deals",
    won: "Won",
    proposal: "Proposal",
    negotiation: "Negotiation",
    discovery: "Discovery",
    recentDeals: "Recent Deals",
    latestOpportunities: "Track your latest sales opportunities",
    viewAll: "View all",
    dealName: "DEAL NAME",
    company: "COMPANY",
    amount: "AMOUNT",
    status: "STATUS",
    todaysTasks: "Today's Tasks",
    upcomingPriorities: "Your upcoming priorities",
    high: "High",
    medium: "Medium",
    low: "Low",
    viewAllTasks: "View all tasks",
    recentActivity: "Recent Activity",
    teamUpdates: "Latest updates from your team",
    viewActivity: "View activity",
    createdDeal: "created a new deal",
    addedContact: "added a new contact",
    completedTask: "completed a task",
    minutesAgo: "minutes ago",
    minuteAgo: "minute ago",
    hoursAgo: "hours ago",
    hourAgo: "hour ago",
    followUp: "Follow up with Acme Corporation",
    prepareProposal: "Prepare project proposal",
    reviewPerformance: "Review monthly performance",
    websiteRedesign: "Website Redesign",
    mobileApplication: "Mobile Application",
    enterpriseSoftware: "Enterprise Software",
    marketingPlatform: "Marketing Platform",
    clientFollowUp: "Client Follow-up",
  },
};

const monthTranslations = {
  de: [
    "Jan",
    "Feb",
    "Mär",
    "Apr",
    "Mai",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Okt",
    "Nov",
    "Dez",
  ],
  en: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-xl p-3">
      <p className="text-xs font-semibold text-slate-500 mb-2">{label}</p>
      {payload.map((item) => (
        <p key={item.dataKey} className="text-xs font-bold text-slate-800">
          {item.name}: ${item.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

const Dashboard = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  const [showCreateMenu, setShowCreateMenu] = useState(false);

  const isGerman = i18n.language.startsWith("de");
  const lang = isGerman ? "de" : "en";
  const tr = translations[lang];

  const createOptions = [
    {
      label: isGerman ? "Neuer Kontakt" : "New Contact",
      path: "/contacts",
    },
    {
      label: isGerman ? "Neuer Interessent" : "New Lead",
      path: "/leads",
    },
    {
      label: isGerman ? "Neues Geschäft" : "New Deal",
      path: "/deals",
    },
    {
      label: isGerman ? "Neue Aufgabe" : "New Task",
      path: "/tasks",
    },
  ];

  const handleCreate = (path) => {
    setShowCreateMenu(false);
    navigate(path, {
      state: { openCreate: true },
    });
  };

  const localizedRevenueData = revenueData.map((item, index) => ({
    ...item,
    month: monthTranslations[lang][index],
  }));

  const localizedPipeline = pipelineData.map((item) => ({
    ...item,
    name: tr[item.name.toLowerCase()],
  }));

  const statTitles = [
    tr.totalRevenue,
    tr.totalContacts,
    tr.activeLeads,
    tr.conversionRate,
  ];

  const dealNames = [
    tr.websiteRedesign,
    tr.mobileApplication,
    tr.enterpriseSoftware,
    tr.marketingPlatform,
  ];

  const taskTitles = [tr.followUp, tr.prepareProposal, tr.reviewPerformance];

  const activityActions = [tr.createdDeal, tr.addedContact, tr.completedTask];

  const activityTargets = [
    tr.websiteRedesign,
    "David Wilson",
    tr.clientFollowUp,
  ];

  const formatActivityTime = (index) => {
    if (isGerman) {
      return ["vor 12 Minuten", "vor 45 Minuten", "vor 2 Stunden"][index];
    }

    return ["12 minutes ago", "45 minutes ago", "2 hours ago"][index];
  };

  return (
    <div className="space-y-7 pb-10">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[11px] font-semibold text-emerald-600 uppercase tracking-wider">
              {tr.businessOverview}
            </span>
          </div>

          <h1 className="text-2xl lg:text-[28px] font-extrabold tracking-tight text-slate-900">
            {tr.greeting} <span>👋</span>
          </h1>

          <p className="text-sm text-slate-500 mt-1.5">{tr.welcome}</p>
        </div>

        <div className="flex items-center gap-2">
          <button className="h-10 px-3 flex items-center gap-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50">
            <CalendarDays size={15} />
            {tr.last12Months}
          </button>

          {/* Add New Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowCreateMenu((prev) => !prev)}
              className="h-10 px-4 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/20 transition-all"
            >
              <Plus size={16} />
              {tr.addNew}
              <ChevronDown
                size={14}
                className={`transition-transform ${
                  showCreateMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {showCreateMenu && (
              <>
                <button
                  aria-label="Close menu"
                  className="fixed inset-0 z-40 cursor-default"
                  onClick={() => setShowCreateMenu(false)}
                />

                <div className="absolute right-0 top-12 z-50 w-52 bg-white border border-slate-100 rounded-xl shadow-xl shadow-slate-200/60 p-1.5">
                  {createOptions.map((item) => (
                    <button
                      key={item.path}
                      onClick={() => handleCreate(item.path)}
                      className="w-full text-left px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-lg hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {statTitles[index]}
                  </p>
                  <h2 className="text-[27px] font-extrabold tracking-tight text-slate-900 mt-2">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.iconBg}`}
                >
                  <Icon size={20} className={stat.iconColor} />
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <span
                  className={`flex items-center gap-1 text-[11px] font-bold ${
                    stat.positive ? "text-emerald-600" : "text-red-500"
                  }`}
                >
                  {stat.positive ? (
                    <ArrowUpRight size={14} />
                  ) : (
                    <ArrowDownRight size={14} />
                  )}
                  {stat.change}
                </span>

                <span className="text-[10px] text-slate-400">
                  {tr.lastMonth}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Analytics */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="xl:col-span-2 bg-white border border-slate-100 rounded-2xl p-5 lg:p-6"
        >
          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {tr.revenueAnalytics}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                {tr.revenueExpenses}
              </p>
            </div>

            <button className="p-2 rounded-lg hover:bg-slate-50 text-slate-400">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-[11px] text-slate-400 font-medium">
                {tr.totalRevenue}
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
                $128,450
              </h2>
              <p className="text-[11px] text-emerald-600 font-semibold mt-1">
                +12.8% {tr.comparedPrevious}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span className="text-[10px] text-slate-500">{tr.revenue}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-400" />
                <span className="text-[10px] text-slate-500">
                  {tr.expenses}
                </span>
              </div>
            </div>
          </div>

          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={localizedRevenueData}
                margin={{ top: 10, right: 5, left: -20, bottom: 0 }}
              >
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
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.14} />
                    <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 5"
                  vertical={false}
                  stroke="#edf1f7"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 10 }}
                  dy={10}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 10 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />

                <Tooltip content={<CustomTooltip />} />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  name={tr.revenue}
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fill="url(#revenueGradient)"
                />

                <Area
                  type="monotone"
                  dataKey="expenses"
                  name={tr.expenses}
                  stroke="#a78bfa"
                  strokeWidth={2}
                  fill="url(#expenseGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border border-slate-100 rounded-2xl p-5 lg:p-6"
        >
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {tr.salesPipeline}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                {tr.dealsByStage}
              </p>
            </div>

            <MoreHorizontal size={19} className="text-slate-400" />
          </div>

          <div className="relative h-[210px] mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={localizedPipeline}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={87}
                  paddingAngle={4}
                  stroke="none"
                >
                  {localizedPipeline.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[28px] font-extrabold text-slate-900">
                486
              </span>
              <span className="text-[10px] text-slate-400">
                {tr.totalDeals}
              </span>
            </div>
          </div>

          <div className="space-y-3 mt-2">
            {localizedPipeline.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs text-slate-500">{item.name}</span>
                </div>

                <span className="text-xs font-bold text-slate-800">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Sections */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Recent Deals */}
        <div className="xl:col-span-2 bg-white border border-slate-100 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between p-5 lg:p-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {tr.recentDeals}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                {tr.latestOpportunities}
              </p>
            </div>

            <button
              onClick={() => navigate("/deals")}
              className="flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700"
            >
              {tr.viewAll}
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[560px]">
              <thead>
                <tr className="bg-slate-50/80 border-y border-slate-100">
                  {[tr.dealName, tr.company, tr.amount, tr.status].map(
                    (item) => (
                      <th
                        key={item}
                        className="px-5 py-3 text-[9px] font-bold tracking-wider text-slate-400"
                      >
                        {item}
                      </th>
                    ),
                  )}
                </tr>
              </thead>

              <tbody>
                {deals.map((deal, index) => (
                  <tr
                    key={deal.name}
                    className="border-b border-slate-50 hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <p className="text-xs font-semibold text-slate-800">
                        {dealNames[index]}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-[9px] font-bold ${deal.avatar}`}
                        >
                          {deal.initials}
                        </div>
                        <span className="text-xs text-slate-500 whitespace-nowrap">
                          {deal.company}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-xs font-bold text-slate-800">
                      {deal.amount}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                          deal.color === "emerald"
                            ? "bg-emerald-50 text-emerald-600"
                            : deal.color === "amber"
                              ? "bg-amber-50 text-amber-600"
                              : deal.color === "blue"
                                ? "bg-blue-50 text-blue-600"
                                : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {tr[deal.status.toLowerCase()]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tasks */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 lg:p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {tr.todaysTasks}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                {tr.upcomingPriorities}
              </p>
            </div>

            <button
              onClick={() => handleCreate("/tasks")}
              className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors"
              title={isGerman ? "Neue Aufgabe" : "New Task"}
            >
              <Plus size={16} />
            </button>
          </div>

          <div className="space-y-4">
            {tasks.map((task, index) => (
              <div key={task.title} className="flex items-start gap-3 group">
                <button className="mt-0.5 text-slate-300 hover:text-blue-600">
                  <Circle size={17} />
                </button>

                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                    {taskTitles[index]}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <span className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Clock3 size={11} />
                      {task.time}
                    </span>

                    <span
                      className={`px-2 py-0.5 rounded-md text-[9px] font-semibold ${task.color}`}
                    >
                      {tr[task.priority.toLowerCase()]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/tasks")}
            className="w-full mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-[11px] font-semibold text-blue-600 hover:text-blue-700"
          >
            {tr.viewAllTasks}
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Activity Section */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 lg:p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              {tr.recentActivity}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">{tr.teamUpdates}</p>
          </div>

          <button className="text-[11px] font-semibold text-blue-600 hover:text-blue-700">
            {tr.viewActivity}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.name}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${activity.color}`}
                >
                  {activity.initials}
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <span className="font-bold">{activity.name}</span>{" "}
                    {activityActions[index]}
                  </p>

                  <p className="text-xs font-semibold text-blue-600 mt-0.5">
                    {activityTargets[index]}
                  </p>

                  <p className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
                    <Icon size={11} />
                    {formatActivityTime(index)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
