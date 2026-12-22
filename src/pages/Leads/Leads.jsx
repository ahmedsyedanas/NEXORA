import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  MoreHorizontal,
  TrendingUp,
  Users,
  Target,
  DollarSign,
  X,
  Check,
  ArrowUpRight,
  Eye,
  Pencil,
  Copy,
  Trash2,
  Mail,
  Building2,
  CalendarDays,
  UserRound,
  Download,
  AlertTriangle,
} from "lucide-react";
import { useToast } from "../../components/common/ToastProvider";
import { useTranslation } from "react-i18next";

const initialLeads = [
  {
    id: 1,
    name: "Alex Morgan",
    company: "Vertex Solutions",
    email: "alex@vertex.com",
    source: "Website",
    value: 12500,
    status: "Qualified",
    owner: "Olivia Rhye",
    initials: "AM",
    color: "bg-purple-100 text-purple-700",
    date: "Dec 20, 2026",
  },
  {
    id: 2,
    name: "Sarah Chen",
    company: "Bright Labs",
    email: "sarah@brightlabs.com",
    source: "LinkedIn",
    value: 8400,
    status: "New",
    owner: "Phoenix Baker",
    initials: "SC",
    color: "bg-pink-100 text-pink-700",
    date: "Dec 19, 2026",
  },
  {
    id: 3,
    name: "James Wilson",
    company: "Northstar Inc.",
    email: "james@northstar.com",
    source: "Referral",
    value: 22000,
    status: "Negotiation",
    owner: "Olivia Rhye",
    initials: "JW",
    color: "bg-blue-100 text-blue-700",
    date: "Dec 18, 2026",
  },
  {
    id: 4,
    name: "Emily Davis",
    company: "CloudPeak",
    email: "emily@cloudpeak.com",
    source: "Campaign",
    value: 5600,
    status: "Contacted",
    owner: "Candice Wu",
    initials: "ED",
    color: "bg-amber-100 text-amber-700",
    date: "Dec 17, 2026",
  },
  {
    id: 5,
    name: "Daniel Kim",
    company: "Nexa Digital",
    email: "daniel@nexa.com",
    source: "Website",
    value: 18700,
    status: "Qualified",
    owner: "Phoenix Baker",
    initials: "DK",
    color: "bg-emerald-100 text-emerald-700",
    date: "Dec 16, 2026",
  },
  {
    id: 6,
    name: "Sophia Turner",
    company: "Apex Group",
    email: "sophia@apex.com",
    source: "LinkedIn",
    value: 9200,
    status: "New",
    owner: "Candice Wu",
    initials: "ST",
    color: "bg-rose-100 text-rose-700",
    date: "Dec 15, 2026",
  },
];

const statusStyles = {
  New: "bg-blue-50 text-blue-700",
  Contacted: "bg-violet-50 text-violet-700",
  Qualified: "bg-emerald-50 text-emerald-700",
  Negotiation: "bg-amber-50 text-amber-700",
};

const stages = ["New", "Contacted", "Qualified", "Negotiation"];

const emptyLead = {
  name: "",
  company: "",
  email: "",
  source: "Website",
  value: "",
};

const translations = {
  de: {
    workspace: "Arbeitsbereich",
    title: "Interessentenverwaltung",
    description:
      "Verwalten Sie Interessenten, verfolgen Sie Verkaufschancen und bauen Sie Ihre Vertriebspipeline aus.",
    addLead: "Neuen Interessenten hinzufügen",
    totalLeads: "Interessenten insgesamt",
    totalLeadsNote: "Alle eingehenden Interessenten",
    pipelineValue: "Pipeline-Wert",
    pipelineNote: "Geschätzter Verkaufswert",
    qualifiedLeads: "Qualifizierte Interessenten",
    qualifiedNote: "Bereit für die Vertriebsnachverfolgung",
    newPeriod: "Neu in diesem Zeitraum",
    newPeriodNote: "Warten auf Erstkontakt",
    pipeline: "Vertriebspipeline",
    pipelineDescription: "Aktuelle Verteilung nach Vertriebsphase.",
    total: "insgesamt",
    allLeads: "Alle Interessenten",
    allLeadsDescription: "Überprüfen und verwalten Sie Ihre Verkaufschancen.",
    search: "Interessenten suchen...",
    export: "CSV exportieren",
    all: "Alle",
    lead: "Interessent",
    source: "Quelle",
    value: "Wert",
    status: "Status",
    owner: "Verantwortlich",
    created: "Erstellt am",
    action: "Aktion",
    viewDetails: "Details anzeigen",
    editLead: "Interessenten bearbeiten",
    duplicateLead: "Interessenten duplizieren",
    deleteLead: "Interessenten löschen",
    noLeads: "Keine Interessenten gefunden. Ändern Sie Ihre Suche oder Filter.",
    showing: "Angezeigt",
    of: "von",
    demoData: "Demodaten · Seite 1 von 1",
    addNewLead: "Neuen Interessenten hinzufügen",
    editTitle: "Interessenten bearbeiten",
    updateDescription: "Interessentendaten aktualisieren.",
    createDescription: "Neue Verkaufschance erstellen.",
    fullName: "Vollständiger Name",
    company: "Unternehmen",
    email: "E-Mail-Adresse",
    estimatedValue: "Geschätzter Wert ($)",
    leadSource: "Quelle des Interessenten",
    cancel: "Abbrechen",
    saveChanges: "Änderungen speichern",
    saveLead: "Interessenten speichern",
    leadDetails: "Interessentendetails",
    completeInfo: "Vollständige Interessenteninformationen",
    estimatedOpportunity: "Geschätzter Verkaufschancenwert",
    deleteQuestion: "Diesen Interessenten löschen?",
    deleteConfirmation:
      "Möchten Sie diesen Interessenten wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.",
    justNow: "Gerade eben",
    copy: "(Kopie)",
    stages: {
      New: "Neu",
      Contacted: "Kontaktiert",
      Qualified: "Qualifiziert",
      Negotiation: "Verhandlung",
    },
    sources: {
      Website: "Webseite",
      LinkedIn: "LinkedIn",
      Referral: "Empfehlung",
      Campaign: "Kampagne",
      Other: "Sonstiges",
    },
    messages: {
      updated: "Interessentendaten erfolgreich aktualisiert.",
      added: "Neuer Interessent erfolgreich hinzugefügt.",
      status: "Status geändert zu",
      duplicated: "Interessent erfolgreich dupliziert.",
      deleted: "wurde gelöscht.",
      noExport: "Es gibt keine Interessenten zum Exportieren.",
      exported: "Interessenten erfolgreich exportiert.",
    },
    fields: {
      name: "Name",
      company: "Unternehmen",
      email: "E-Mail",
      source: "Quelle",
      value: "Wert",
      status: "Status",
      owner: "Verantwortlich",
    },
  },
  en: {
    workspace: "Workspace",
    title: "Lead Management",
    description:
      "Track prospects, manage opportunities and grow your pipeline.",
    addLead: "Add New Lead",
    totalLeads: "Total leads",
    totalLeadsNote: "All incoming prospects",
    pipelineValue: "Pipeline value",
    pipelineNote: "Estimated opportunity value",
    qualifiedLeads: "Qualified leads",
    qualifiedNote: "Ready for sales follow-up",
    newPeriod: "New this period",
    newPeriodNote: "Waiting for first contact",
    pipeline: "Lead pipeline",
    pipelineDescription: "Current distribution by sales stage.",
    total: "total leads",
    allLeads: "All leads",
    allLeadsDescription: "Review and manage your sales opportunities.",
    search: "Search leads...",
    export: "Export CSV",
    all: "All",
    lead: "Lead",
    source: "Source",
    value: "Value",
    status: "Status",
    owner: "Lead owner",
    created: "Created",
    action: "Action",
    viewDetails: "View details",
    editLead: "Edit lead",
    duplicateLead: "Duplicate lead",
    deleteLead: "Delete lead",
    noLeads: "No leads found. Try another search or filter.",
    showing: "Showing",
    of: "of",
    demoData: "Demo data · Page 1 of 1",
    addNewLead: "Add new lead",
    editTitle: "Edit lead",
    updateDescription: "Update lead information.",
    createDescription: "Create a new sales opportunity.",
    fullName: "Full name",
    company: "Company",
    email: "Email address",
    estimatedValue: "Estimated value ($)",
    leadSource: "Lead source",
    cancel: "Cancel",
    saveChanges: "Save changes",
    saveLead: "Save lead",
    leadDetails: "Lead details",
    completeInfo: "Complete lead information",
    estimatedOpportunity: "Estimated opportunity value",
    deleteQuestion: "Delete this lead?",
    deleteConfirmation:
      "Are you sure you want to delete this lead? This action cannot be undone.",
    justNow: "Just now",
    copy: "(Copy)",
    stages: {
      New: "New",
      Contacted: "Contacted",
      Qualified: "Qualified",
      Negotiation: "Negotiation",
    },
    sources: {
      Website: "Website",
      LinkedIn: "LinkedIn",
      Referral: "Referral",
      Campaign: "Campaign",
      Other: "Other",
    },
    messages: {
      updated: "Lead details updated successfully.",
      added: "New lead added successfully.",
      status: "status changed to",
      duplicated: "Lead duplicated successfully.",
      deleted: "has been deleted.",
      noExport: "There are no leads to export.",
      exported: "Leads exported successfully.",
    },
    fields: {
      name: "Name",
      company: "Company",
      email: "Email",
      source: "Source",
      value: "Value",
      status: "Status",
      owner: "Owner",
    },
  },
};


const Leads = () => {
  const { success, error } = useToast();
  const { i18n } = useTranslation();

  const isGerman = i18n.language.startsWith("de");
  const tr = isGerman ? translations.de : translations.en;

  const [leads, setLeads] = useState(initialLeads);
  const [search, setSearch] = useState("");
  const [activeStatus, setActiveStatus] = useState("All");
  const [openActionId, setOpenActionId] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [viewLead, setViewLead] = useState(null);
  const [deleteLead, setDeleteLead] = useState(null);

  const [newLead, setNewLead] = useState(emptyLead);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const term = search.toLowerCase();

      const matchesSearch = [
        lead.name,
        lead.company,
        lead.email,
        lead.source,
        lead.owner,
      ].some((value) => value.toLowerCase().includes(term));

      const matchesStatus =
        activeStatus === "All" || lead.status === activeStatus;

      return matchesSearch && matchesStatus;
    });
  }, [leads, search, activeStatus]);

  const totalValue = leads.reduce((sum, lead) => sum + lead.value, 0);
  const qualified = leads.filter((lead) => lead.status === "Qualified").length;
  const newCount = leads.filter((lead) => lead.status === "New").length;

  const getInitials = (name) =>
    name
      .trim()
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "NL";

  const formatStatus = (status) => tr.stages[status] || status;
  const formatSource = (source) => tr.sources[source] || source;

  const openAddModal = () => {
    setEditingLead(null);
    setNewLead(emptyLead);
    setShowModal(true);
  };

  const openEditModal = (lead) => {
    setEditingLead(lead);
    setNewLead({
      name: lead.name,
      company: lead.company,
      email: lead.email,
      source: lead.source,
      value: String(lead.value),
    });
    setOpenActionId(null);
    setViewLead(null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingLead(null);
    setNewLead(emptyLead);
  };

  const handleSaveLead = (e) => {
    e.preventDefault();

    if (editingLead) {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === editingLead.id
            ? {
                ...lead,
                ...newLead,
                value: Number(newLead.value) || 0,
                initials: getInitials(newLead.name),
              }
            : lead,
        ),
      );

      success(tr.messages.updated);
    } else {
      const lead = {
        ...newLead,
        id: Date.now(),
        value: Number(newLead.value) || 0,
        status: "New",
        owner: "Admin User",
        initials: getInitials(newLead.name),
        color: "bg-indigo-100 text-indigo-700",
        date: tr.justNow,
      };

      setLeads((prev) => [lead, ...prev]);
      setActiveStatus("All");
      setSearch("");
      success(tr.messages.added);
    }

    closeModal();
  };

  const handleStatusChange = (lead, status) => {
    if (lead.status === status) return;

    setLeads((prev) =>
      prev.map((item) => (item.id === lead.id ? { ...item, status } : item)),
    );

    success(`${lead.name}: ${tr.messages.status} ${formatStatus(status)}.`);
  };

  const handleDuplicate = (lead) => {
    const duplicate = {
      ...lead,
      id: Date.now(),
      name: `${lead.name} ${tr.copy}`,
      email: lead.email,
      status: "New",
      date: tr.justNow,
    };

    setLeads((prev) => [duplicate, ...prev]);
    setOpenActionId(null);
    setActiveStatus("All");
    success(tr.messages.duplicated);
  };

  const handleDelete = () => {
    if (!deleteLead) return;

    setLeads((prev) => prev.filter((lead) => lead.id !== deleteLead.id));

    if (viewLead?.id === deleteLead.id) {
      setViewLead(null);
    }

    success(`${deleteLead.name} ${tr.messages.deleted}`);
    setDeleteLead(null);
  };

  const handleExport = () => {
    if (!filteredLeads.length) {
      error(tr.messages.noExport);
      return;
    }

    const headers = [
      tr.fields.name,
      tr.fields.company,
      tr.fields.email,
      tr.fields.source,
      tr.fields.value,
      tr.fields.status,
      tr.fields.owner,
    ];

    const rows = filteredLeads.map((lead) => [
      lead.name,
      lead.company,
      lead.email,
      formatSource(lead.source),
      lead.value,
      formatStatus(lead.status),
      lead.owner,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nexora-leads.csv";
    link.click();

    URL.revokeObjectURL(url);
    success(tr.messages.exported);
  };

  const handleAction = (action, lead) => {
    setOpenActionId(null);

    if (action === "view") setViewLead(lead);
    if (action === "edit") openEditModal(lead);
    if (action === "duplicate") handleDuplicate(lead);
    if (action === "delete") setDeleteLead(lead);
  };

  const inputClass =
    "w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-xs text-slate-700 outline-none focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-50";

  const stats = [
    {
      label: tr.totalLeads,
      value: leads.length,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
      note: tr.totalLeadsNote,
    },
    {
      label: tr.pipelineValue,
      value: `$${totalValue.toLocaleString("en-US")}`,
      icon: DollarSign,
      color: "bg-emerald-50 text-emerald-600",
      note: tr.pipelineNote,
    },
    {
      label: tr.qualifiedLeads,
      value: qualified,
      icon: Target,
      color: "bg-violet-50 text-violet-600",
      note: tr.qualifiedNote,
    },
    {
      label: tr.newPeriod,
      value: newCount,
      icon: TrendingUp,
      color: "bg-amber-50 text-amber-600",
      note: tr.newPeriodNote,
    },
  ];

  return (
    <div
      className="space-y-7"
      onClick={() => openActionId && setOpenActionId(null)}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
            <span>{tr.workspace}</span>
            <span>/</span>
            <span className="text-blue-600 font-medium">
              {isGerman ? "Interessenten" : "Leads"}
            </span>
          </div>
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900">
            {tr.title}
          </h1>
          <p className="text-sm text-slate-500 mt-1">{tr.description}</p>
        </div>

        <button
          onClick={openAddModal}
          className="h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
        >
          <Plus size={16} />
          {tr.addLead}
        </button>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="bg-white border border-slate-100 rounded-2xl p-4 sm:p-5 shadow-sm shadow-slate-200/40"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}
                >
                  <Icon size={19} />
                </div>
                <ArrowUpRight size={17} className="text-slate-300" />
              </div>
              <p className="text-2xl font-bold text-slate-900 mt-4">
                {stat.value}
              </p>
              <p className="text-xs font-semibold text-slate-700 mt-1">
                {stat.label}
              </p>
              <p className="text-[10px] text-slate-400 mt-1">{stat.note}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Pipeline Summary */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-sm shadow-slate-200/40">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-sm font-bold text-slate-900">{tr.pipeline}</h2>
            <p className="text-xs text-slate-400 mt-1">
              {tr.pipelineDescription}
            </p>
          </div>
          <span className="text-[10px] font-semibold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg">
            {leads.length} {tr.total}
          </span>
        </div>

        <div className="flex h-3 overflow-hidden rounded-full bg-slate-100 gap-0.5">
          {stages.map((status) => {
            const count = leads.filter((lead) => lead.status === status).length;
            const colors = {
              New: "bg-blue-500",
              Contacted: "bg-violet-500",
              Qualified: "bg-emerald-500",
              Negotiation: "bg-amber-500",
            };

            return (
              <div
                key={status}
                className={`${colors[status]} transition-all duration-300`}
                style={{
                  width: `${leads.length ? (count / leads.length) * 100 : 0}%`,
                }}
                title={`${formatStatus(status)}: ${count}`}
              />
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
          {stages.map((status) => {
            const colors = {
              New: "bg-blue-500",
              Contacted: "bg-violet-500",
              Qualified: "bg-emerald-500",
              Negotiation: "bg-amber-500",
            };

            return (
              <div key={status} className="flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${colors[status]}`}
                />
                <div>
                  <p className="text-[10px] text-slate-400">
                    {formatStatus(status)}
                  </p>
                  <p className="text-sm font-bold text-slate-800">
                    {leads.filter((lead) => lead.status === status).length}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lead Table */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm shadow-slate-200/40 overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {tr.allLeads}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {tr.allLeadsDescription}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1 sm:w-[240px]">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={tr.search}
                  className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 bg-slate-50/60 text-xs outline-none focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-50"
                />
              </div>

              <button
                onClick={handleExport}
                className="h-10 px-3 flex items-center justify-center gap-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <Download size={15} />
                {tr.export}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-1">
            {["All", ...stages].map((status) => (
              <button
                key={status}
                onClick={() => setActiveStatus(status)}
                className={`shrink-0 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeStatus === status
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                {status === "All" ? tr.all : formatStatus(status)}
                <span className="ml-2 text-[10px] opacity-60">
                  {status === "All"
                    ? leads.length
                    : leads.filter((lead) => lead.status === status).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="bg-slate-50/70">
                {[
                  tr.lead,
                  tr.source,
                  tr.value,
                  tr.status,
                  tr.owner,
                  tr.created,
                  tr.action,
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-4 py-3.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 first:pl-5 last:pr-5"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${lead.color}`}
                      >
                        {lead.initials}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">
                          {lead.name}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          {lead.company}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {lead.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-xs text-slate-500">
                    {formatSource(lead.source)}
                  </td>

                  <td className="px-4 py-4 text-xs font-bold text-slate-800">
                    ${lead.value.toLocaleString("en-US")}
                  </td>

                  <td className="px-4 py-4">
                    <select
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead, e.target.value)}
                      className={`px-2.5 py-1.5 rounded-full text-[10px] font-semibold border-0 outline-none cursor-pointer ${statusStyles[lead.status]}`}
                    >
                      {stages.map((status) => (
                        <option key={status} value={status}>
                          {formatStatus(status)}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-4 py-4 text-xs text-slate-600">
                    {lead.owner}
                  </td>

                  <td className="px-4 py-4 text-xs text-slate-500">
                    {lead.date}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenActionId(
                            openActionId === lead.id ? null : lead.id,
                          );
                        }}
                        className={`p-2 rounded-lg transition-colors ${
                          openActionId === lead.id
                            ? "text-blue-600 bg-blue-50"
                            : "text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                        }`}
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      <AnimatePresence>
                        {openActionId === lead.id && (
                          <motion.div
                            initial={{ opacity: 0, y: 7, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 7, scale: 0.97 }}
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-0 top-10 z-50 w-48 bg-white border border-slate-100 rounded-xl shadow-xl shadow-slate-900/10 p-1.5 text-left"
                          >
                            {[
                              {
                                label: tr.viewDetails,
                                icon: Eye,
                                action: "view",
                              },
                              {
                                label: tr.editLead,
                                icon: Pencil,
                                action: "edit",
                              },
                              {
                                label: tr.duplicateLead,
                                icon: Copy,
                                action: "duplicate",
                              },
                            ].map((item) => {
                              const Icon = item.icon;

                              return (
                                <button
                                  key={item.action}
                                  onClick={() =>
                                    handleAction(item.action, lead)
                                  }
                                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-600 hover:text-blue-700 hover:bg-blue-50"
                                >
                                  <Icon size={15} />
                                  {item.label}
                                </button>
                              );
                            })}

                            <div className="h-px bg-slate-100 my-1" />

                            <button
                              onClick={() => handleAction("delete", lead)}
                              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50"
                            >
                              <Trash2 size={15} />
                              {tr.deleteLead}
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredLeads.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="py-16 text-center text-sm text-slate-400"
                  >
                    {tr.noLeads}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            {tr.showing}{" "}
            <span className="font-semibold text-slate-700">
              {filteredLeads.length}
            </span>{" "}
            {tr.of}{" "}
            <span className="font-semibold text-slate-700">{leads.length}</span>{" "}
            {isGerman ? "Interessenten" : "leads"}
          </p>
          <span className="text-xs text-slate-400">{tr.demoData}</span>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    {editingLead ? tr.editTitle : tr.addNewLead}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {editingLead ? tr.updateDescription : tr.createDescription}
                  </p>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-lg text-slate-400 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSaveLead} className="p-5 space-y-4">
                {[
                  {
                    label: tr.fullName,
                    key: "name",
                    placeholder: "e.g. Alex Morgan",
                    type: "text",
                  },
                  {
                    label: tr.company,
                    key: "company",
                    placeholder: isGerman ? "Firmenname" : "Company name",
                    type: "text",
                  },
                  {
                    label: tr.email,
                    key: "email",
                    placeholder: "alex@company.com",
                    type: "email",
                  },
                  {
                    label: tr.estimatedValue,
                    key: "value",
                    placeholder: "5000",
                    type: "number",
                  },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {field.label}
                    </label>
                    <input
                      required
                      type={field.type}
                      min={field.type === "number" ? "0" : undefined}
                      value={newLead[field.key]}
                      onChange={(e) =>
                        setNewLead((prev) => ({
                          ...prev,
                          [field.key]: e.target.value,
                        }))
                      }
                      placeholder={field.placeholder}
                      className={inputClass}
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {tr.leadSource}
                  </label>
                  <select
                    value={newLead.source}
                    onChange={(e) =>
                      setNewLead((prev) => ({
                        ...prev,
                        source: e.target.value,
                      }))
                    }
                    className={inputClass}
                  >
                    <option value="Website">{formatSource("Website")}</option>
                    <option value="LinkedIn">{formatSource("LinkedIn")}</option>
                    <option value="Referral">{formatSource("Referral")}</option>
                    <option value="Campaign">{formatSource("Campaign")}</option>
                    <option value="Other">{formatSource("Other")}</option>
                  </select>
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="h-10 px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    {tr.cancel}
                  </button>
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-600/20 flex items-center gap-2"
                  >
                    <Check size={15} />
                    {editingLead ? tr.saveChanges : tr.saveLead}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View Details Modal */}
      <AnimatePresence>
        {viewLead && (
          <div className="fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-5 border-b border-slate-100 flex justify-between items-center">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    {tr.leadDetails}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {tr.completeInfo}
                  </p>
                </div>
                <button
                  onClick={() => setViewLead(null)}
                  className="p-2 rounded-lg text-slate-400 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-base font-bold ${viewLead.color}`}
                  >
                    {viewLead.initials}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {viewLead.name}
                    </h3>
                    <p className="text-xs text-slate-500">{viewLead.company}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      label: tr.email,
                      value: viewLead.email,
                      icon: Mail,
                    },
                    {
                      label: tr.company,
                      value: viewLead.company,
                      icon: Building2,
                    },
                    {
                      label: tr.owner,
                      value: viewLead.owner,
                      icon: UserRound,
                    },
                    {
                      label: tr.leadSource,
                      value: formatSource(viewLead.source),
                      icon: Target,
                    },
                    {
                      label: tr.created,
                      value: viewLead.date,
                      icon: CalendarDays,
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div key={item.label} className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                          <Icon size={16} />
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400">
                            {item.label}
                          </p>
                          <p className="text-xs font-semibold text-slate-700">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 p-4 rounded-xl bg-blue-50/70 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-blue-500 font-medium">
                      {tr.estimatedOpportunity}
                    </p>
                    <p className="text-xl font-bold text-blue-700 mt-1">
                      ${viewLead.value.toLocaleString("en-US")}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1.5 rounded-full text-[10px] font-bold ${statusStyles[viewLead.status]}`}
                  >
                    {formatStatus(viewLead.status)}
                  </span>
                </div>

                <button
                  onClick={() => openEditModal(viewLead)}
                  className="w-full mt-5 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <Pencil size={15} />
                  {tr.editLead}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteLead && (
          <div className="fixed inset-0 z-[110] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 text-center"
            >
              <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <AlertTriangle size={22} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mt-4">
                {tr.deleteQuestion}
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {isGerman
                  ? `Möchten Sie ${deleteLead.name} wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.`
                  : `Are you sure you want to delete ${deleteLead.name}? This action cannot be undone.`}
              </p>
              <div className="flex gap-2 mt-6">
                <button
                  onClick={() => setDeleteLead(null)}
                  className="flex-1 h-10 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  {tr.cancel}
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
                >
                  {tr.deleteLead}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Leads;
