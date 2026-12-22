import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  MoreHorizontal,
  DollarSign,
  BriefcaseBusiness,
  TrendingUp,
  Target,
  X,
  Check,
  CalendarDays,
  UserRound,
  ArrowUpRight,
  LayoutGrid,
  List,
  Eye,
  Pencil,
  Copy,
  Trash2,
  Building2,
  AlertTriangle,
  Download,
} from "lucide-react";
import { useToast } from "../../components/common/ToastProvider";
import { useTranslation } from "react-i18next";

const initialDeals = [
  {
    id: 1,
    title: "Website Redesign",
    company: "Vertex Solutions",
    contact: "Alex Morgan",
    value: 18500,
    stage: "Proposal",
    probability: 75,
    closing: "Dec 28, 2026",
    owner: "Olivia Rhye",
    color: "bg-purple-100 text-purple-700",
    initials: "VS",
  },
  {
    id: 2,
    title: "Enterprise Software",
    company: "Bright Labs",
    contact: "Sarah Chen",
    value: 32000,
    stage: "Negotiation",
    probability: 90,
    closing: "Dec 30, 2026",
    owner: "Phoenix Baker",
    color: "bg-pink-100 text-pink-700",
    initials: "BL",
  },
  {
    id: 3,
    title: "Cloud Migration",
    company: "Northstar Inc.",
    contact: "James Wilson",
    value: 24500,
    stage: "Qualified",
    probability: 50,
    closing: "Jan 12, 2027",
    owner: "Olivia Rhye",
    color: "bg-blue-100 text-blue-700",
    initials: "NS",
  },
  {
    id: 4,
    title: "Mobile App Development",
    company: "CloudPeak",
    contact: "Emily Davis",
    value: 42000,
    stage: "Lead",
    probability: 20,
    closing: "Jan 20, 2027",
    owner: "Candice Wu",
    color: "bg-amber-100 text-amber-700",
    initials: "CP",
  },
  {
    id: 5,
    title: "CRM Integration",
    company: "Nexa Digital",
    contact: "Daniel Kim",
    value: 15600,
    stage: "Proposal",
    probability: 70,
    closing: "Jan 05, 2027",
    owner: "Phoenix Baker",
    color: "bg-emerald-100 text-emerald-700",
    initials: "ND",
  },
  {
    id: 6,
    title: "Digital Transformation",
    company: "Apex Group",
    contact: "Sophia Turner",
    value: 58000,
    stage: "Negotiation",
    probability: 85,
    closing: "Jan 15, 2027",
    owner: "Candice Wu",
    color: "bg-rose-100 text-rose-700",
    initials: "AG",
  },
];

const stages = ["Lead", "Qualified", "Proposal", "Negotiation", "Won", "Lost"];

const stageStyles = {
  Lead: "bg-slate-100 text-slate-600",
  Qualified: "bg-blue-50 text-blue-700",
  Proposal: "bg-violet-50 text-violet-700",
  Negotiation: "bg-amber-50 text-amber-700",
  Won: "bg-emerald-50 text-emerald-700",
  Lost: "bg-red-50 text-red-600",
};

const stageProbabilities = {
  Lead: 20,
  Qualified: 50,
  Proposal: 70,
  Negotiation: 90,
  Won: 100,
  Lost: 0,
};

const emptyDeal = {
  title: "",
  company: "",
  contact: "",
  value: "",
  closing: "",
  stage: "Lead",
};

const inputClass =
  "w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-xs text-slate-700 outline-none focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-50";

const translations = {
  de: {
    workspace: "Arbeitsbereich",
    deals: "Abschlüsse",
    title: "Abschlüsse & Vertriebspipeline",
    subtitle:
      "Verfolgen Sie Umsatzchancen und führen Sie Abschlüsse zum Erfolg.",
    createDeal: "Abschluss erstellen",

    pipelineValue: "Pipeline-Wert",
    openOpportunities: "Offene Verkaufschancen",
    wonRevenue: "Erzielter Umsatz",
    successfullyClosed: "Erfolgreich abgeschlossen",
    weightedForecast: "Gewichtete Prognose",
    probabilityAdjusted: "Nach Abschlusswahrscheinlichkeit",
    totalDeals: "Abschlüsse insgesamt",
    allOpportunities: "Alle Verkaufschancen",

    salesPipeline: "Vertriebspipeline",
    pipelineDescription:
      "Behalten Sie alle Verkaufschancen in jeder Vertriebsphase im Blick.",
    search: "Abschlüsse suchen...",
    export: "CSV exportieren",
    pipelineView: "Pipeline-Ansicht",
    listView: "Listenansicht",

    all: "Alle",
    Lead: "Neuer Interessent",
    Qualified: "Qualifiziert",
    Proposal: "Angebot erstellt",
    Negotiation: "Verhandlung",
    Won: "Gewonnen",
    Lost: "Verloren",

    probability: "Abschlusswahrscheinlichkeit",
    noDate: "Kein Datum",
    noDealsHere: "Keine Abschlüsse in dieser Phase",
    deal: "Abschluss",
    contact: "Kontakt",
    value: "Wert",
    stage: "Phase",
    closingDate: "Abschlussdatum",
    action: "Aktion",
    noDealsFound:
      "Keine Abschlüsse gefunden. Versuchen Sie eine andere Suche oder einen anderen Filter.",
    showing: "Angezeigt",
    of: "von",
    demoData: "Demodaten · Seite 1 von 1",

    viewDetails: "Details ansehen",
    editDeal: "Abschluss bearbeiten",
    duplicateDeal: "Abschluss duplizieren",
    deleteDeal: "Abschluss löschen",

    editTitle: "Abschluss bearbeiten",
    createTitle: "Neuen Abschluss erstellen",
    updateDescription: "Abschlussinformationen aktualisieren.",
    createDescription: "Eine neue Umsatzchance hinzufügen.",
    dealName: "Name des Abschlusses",
    company: "Unternehmen",
    contactPerson: "Ansprechpartner",
    dealValue: "Abschlusswert ($)",
    closingDateLabel: "Abschlussdatum",
    salesStage: "Vertriebsphase",
    cancel: "Abbrechen",
    saveChanges: "Änderungen speichern",
    saveDeal: "Abschluss speichern",

    detailsTitle: "Abschlussdetails",
    completeInformation: "Vollständige Informationen zur Verkaufschance",
    dealOwner: "Verantwortlich",
    notSet: "Nicht festgelegt",
    dealValueLabel: "Abschlusswert",

    deleteQuestion: "Diesen Abschluss löschen?",
    deleteConfirmation: "Möchten Sie den Abschluss",
    deleteWarning:
      "wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.",

    noExport: "Es gibt keine Abschlüsse zum Exportieren.",
    exportSuccess: "Abschlüsse erfolgreich exportiert.",
    updateSuccess: "Abschluss erfolgreich aktualisiert.",
    createSuccess: "Neuer Abschluss erfolgreich erstellt.",
    duplicateSuccess: "Abschluss erfolgreich dupliziert.",
    deleteSuccess: "Abschluss erfolgreich gelöscht.",
    moved: "wurde verschoben nach",

    copy: "(Kopie)",
    justCreated: "Gerade erstellt",
    placeholderDeal: "z. B. Website-Relaunch",
    placeholderCompany: "Name des Unternehmens",
    placeholderContact: "Name des Ansprechpartners",
  },

  en: {
    workspace: "Workspace",
    deals: "Deals",
    title: "Deals & Pipeline",
    subtitle: "Track revenue opportunities and move deals towards success.",
    createDeal: "Create Deal",

    pipelineValue: "Pipeline value",
    openOpportunities: "Open opportunities",
    wonRevenue: "Won revenue",
    successfullyClosed: "Successfully closed",
    weightedForecast: "Weighted forecast",
    probabilityAdjusted: "Probability adjusted",
    totalDeals: "Total deals",
    allOpportunities: "All opportunities",

    salesPipeline: "Sales pipeline",
    pipelineDescription:
      "Visualize every opportunity across your sales stages.",
    search: "Search deals...",
    export: "Export CSV",
    pipelineView: "Pipeline view",
    listView: "List view",

    all: "All",
    Lead: "Lead",
    Qualified: "Qualified",
    Proposal: "Proposal",
    Negotiation: "Negotiation",
    Won: "Won",
    Lost: "Lost",

    probability: "Probability",
    noDate: "No date",
    noDealsHere: "No deals here",
    deal: "Deal",
    contact: "Contact",
    value: "Value",
    stage: "Stage",
    closingDate: "Closing date",
    action: "Action",
    noDealsFound: "No deals found. Try another search or filter.",
    showing: "Showing",
    of: "of",
    demoData: "Demo data · Page 1 of 1",

    viewDetails: "View details",
    editDeal: "Edit deal",
    duplicateDeal: "Duplicate deal",
    deleteDeal: "Delete deal",

    editTitle: "Edit deal",
    createTitle: "Create new deal",
    updateDescription: "Update deal information.",
    createDescription: "Add a new revenue opportunity.",
    dealName: "Deal name",
    company: "Company",
    contactPerson: "Contact person",
    dealValue: "Deal value ($)",
    closingDateLabel: "Closing date",
    salesStage: "Sales stage",
    cancel: "Cancel",
    saveChanges: "Save changes",
    saveDeal: "Save deal",

    detailsTitle: "Deal details",
    completeInformation: "Complete opportunity information",
    dealOwner: "Deal owner",
    notSet: "Not set",
    dealValueLabel: "Deal value",

    deleteQuestion: "Delete this deal?",
    deleteConfirmation: "Are you sure you want to delete",
    deleteWarning: "This action cannot be undone.",

    noExport: "There are no deals to export.",
    exportSuccess: "Deals exported successfully.",
    updateSuccess: "Deal details updated successfully.",
    createSuccess: "New deal created successfully.",
    duplicateSuccess: "Deal duplicated successfully.",
    deleteSuccess: "Deal deleted successfully.",
    moved: "moved to",

    copy: "(Copy)",
    justCreated: "Just created",
    placeholderDeal: "e.g. Website Redesign",
    placeholderCompany: "Company name",
    placeholderContact: "Contact name",
  },
};

const Deals = () => {
  const { success, error } = useToast();
  const { i18n } = useTranslation();

  const isGerman = i18n.language.startsWith("de");
  const tr = isGerman ? translations.de : translations.en;

  const getStageLabel = (stage) => tr[stage] || stage;

  const [deals, setDeals] = useState(initialDeals);
  const [search, setSearch] = useState("");
  const [activeStage, setActiveStage] = useState("All");
  const [view, setView] = useState("pipeline");

  const [showModal, setShowModal] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [viewDeal, setViewDeal] = useState(null);
  const [deleteDeal, setDeleteDeal] = useState(null);
  const [openActionId, setOpenActionId] = useState(null);

  const [newDeal, setNewDeal] = useState(emptyDeal);

  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => {
      const term = search.toLowerCase();

      const matchesSearch = [
        deal.title,
        deal.company,
        deal.contact,
        deal.owner,
      ].some((value) => value.toLowerCase().includes(term));

      const matchesStage = activeStage === "All" || deal.stage === activeStage;

      return matchesSearch && matchesStage;
    });
  }, [deals, search, activeStage]);

  const totalValue = deals
    .filter((deal) => !["Won", "Lost"].includes(deal.stage))
    .reduce((sum, deal) => sum + deal.value, 0);

  const wonValue = deals
    .filter((deal) => deal.stage === "Won")
    .reduce((sum, deal) => sum + deal.value, 0);

  const weightedValue = deals
    .filter((deal) => !["Won", "Lost"].includes(deal.stage))
    .reduce((sum, deal) => sum + deal.value * (deal.probability / 100), 0);

  const getInitials = (company) =>
    company
      .trim()
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "ND";

  const openAddModal = () => {
    setEditingDeal(null);
    setNewDeal(emptyDeal);
    setShowModal(true);
  };

  const openEditModal = (deal) => {
    setEditingDeal(deal);
    setNewDeal({
      title: deal.title,
      company: deal.company,
      contact: deal.contact,
      value: String(deal.value),
      closing: "",
      stage: deal.stage,
    });
    setOpenActionId(null);
    setViewDeal(null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingDeal(null);
    setNewDeal(emptyDeal);
  };

  const handleSaveDeal = (e) => {
    e.preventDefault();

    if (editingDeal) {
      setDeals((prev) =>
        prev.map((deal) =>
          deal.id === editingDeal.id
            ? {
                ...deal,
                ...newDeal,
                value: Number(newDeal.value) || 0,
                probability: stageProbabilities[newDeal.stage],
                initials: getInitials(newDeal.company),
              }
            : deal,
        ),
      );

      success(tr.updateSuccess);
    } else {
      const deal = {
        ...newDeal,
        id: Date.now(),
        value: Number(newDeal.value) || 0,
        probability: stageProbabilities[newDeal.stage],
        owner: "Admin User",
        color: "bg-indigo-100 text-indigo-700",
        initials: getInitials(newDeal.company),
        closing: newDeal.closing || tr.notSet,
      };

      setDeals((prev) => [deal, ...prev]);
      setActiveStage("All");
      setSearch("");
      success(tr.createSuccess);
    }

    closeModal();
  };

  const updateStage = (deal, stage) => {
    if (deal.stage === stage) return;

    setDeals((prev) =>
      prev.map((item) =>
        item.id === deal.id
          ? {
              ...item,
              stage,
              probability: stageProbabilities[stage],
            }
          : item,
      ),
    );

    success(`${deal.title} ${tr.moved} ${getStageLabel(stage)}.`);
  };

  const handleDuplicate = (deal) => {
    const duplicate = {
      ...deal,
      id: Date.now(),
      title: `${deal.title} ${tr.copy}`,
      stage: "Lead",
      probability: 20,
    };

    setDeals((prev) => [duplicate, ...prev]);
    setOpenActionId(null);
    setActiveStage("All");

    success(tr.duplicateSuccess);
  };

  const handleDelete = () => {
    if (!deleteDeal) return;

    setDeals((prev) => prev.filter((deal) => deal.id !== deleteDeal.id));

    success(`${deleteDeal.title} ${tr.deleteSuccess}`);
    setDeleteDeal(null);
  };

  const handleAction = (action, deal) => {
    setOpenActionId(null);

    if (action === "view") setViewDeal(deal);
    if (action === "edit") openEditModal(deal);
    if (action === "duplicate") handleDuplicate(deal);
    if (action === "delete") setDeleteDeal(deal);
  };

  const handleExport = () => {
    if (!filteredDeals.length) {
      error(tr.noExport);
      return;
    }

    const headers = isGerman
      ? [
          "Abschluss",
          "Unternehmen",
          "Kontakt",
          "Wert",
          "Phase",
          "Wahrscheinlichkeit",
          "Verantwortlich",
        ]
      : [
          "Deal",
          "Company",
          "Contact",
          "Value",
          "Stage",
          "Probability",
          "Owner",
        ];

    const rows = filteredDeals.map((deal) => [
      deal.title,
      deal.company,
      deal.contact,
      deal.value,
      getStageLabel(deal.stage),
      `${deal.probability}%`,
      deal.owner,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nexora-deals.csv";
    link.click();

    URL.revokeObjectURL(url);
    success(tr.exportSuccess);
  };

  const actionMenu = (deal) => (
    <div className="relative">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpenActionId(openActionId === deal.id ? null : deal.id);
        }}
        className={`p-2 rounded-lg transition-colors ${
          openActionId === deal.id
            ? "text-blue-600 bg-blue-50"
            : "text-slate-400 hover:text-blue-600 hover:bg-blue-50"
        }`}
      >
        <MoreHorizontal size={18} />
      </button>

      <AnimatePresence>
        {openActionId === deal.id && (
          <motion.div
            initial={{ opacity: 0, y: 7, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 7, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-10 z-50 w-48 bg-white border border-slate-100 rounded-xl shadow-xl shadow-slate-900/10 p-1.5"
          >
            {[
              { label: tr.viewDetails, icon: Eye, action: "view" },
              { label: tr.editDeal, icon: Pencil, action: "edit" },
              { label: tr.duplicateDeal, icon: Copy, action: "duplicate" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.action}
                  onClick={() => handleAction(item.action, deal)}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-600 hover:text-blue-700 hover:bg-blue-50"
                >
                  <Icon size={15} />
                  {item.label}
                </button>
              );
            })}

            <div className="h-px bg-slate-100 my-1" />

            <button
              onClick={() => handleAction("delete", deal)}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50"
            >
              <Trash2 size={15} />
              {tr.deleteDeal}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div
      className="space-y-7"
      onClick={() => openActionId && setOpenActionId(null)}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
            <span>{tr.workspace}</span>
            <span>/</span>
            <span className="text-blue-600 font-medium">{tr.deals}</span>
          </div>
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900">
            {tr.title}
          </h1>
          <p className="text-sm text-slate-500 mt-1">{tr.subtitle}</p>
        </div>

        <button
          onClick={openAddModal}
          className="h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
        >
          <Plus size={16} />
          {tr.createDeal}
        </button>
      </motion.div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {[
          {
            label: tr.pipelineValue,
            value: `$${totalValue.toLocaleString("en-US")}`,
            icon: DollarSign,
            color: "bg-blue-50 text-blue-600",
            note: tr.openOpportunities,
          },
          {
            label: tr.wonRevenue,
            value: `$${wonValue.toLocaleString("en-US")}`,
            icon: TrendingUp,
            color: "bg-emerald-50 text-emerald-600",
            note: tr.successfullyClosed,
          },
          {
            label: tr.weightedForecast,
            value: `$${Math.round(weightedValue).toLocaleString("en-US")}`,
            icon: Target,
            color: "bg-violet-50 text-violet-600",
            note: tr.probabilityAdjusted,
          },
          {
            label: tr.totalDeals,
            value: deals.length,
            icon: BriefcaseBusiness,
            color: "bg-amber-50 text-amber-600",
            note: tr.allOpportunities,
          },
        ].map((stat, index) => {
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
              <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-4">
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

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm shadow-slate-200/40 overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {tr.salesPipeline}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {tr.pipelineDescription}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tr.search}
                className="w-full sm:w-[210px] h-10 pl-9 pr-3 rounded-xl border border-slate-200 bg-slate-50/60 text-xs outline-none focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-50"
              />
            </div>

            <button
              onClick={handleExport}
              className="h-10 px-3 flex items-center justify-center gap-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <Download size={15} />
              {tr.export}
            </button>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100">
              <button
                onClick={() => setView("pipeline")}
                className={`p-2 rounded-lg ${
                  view === "pipeline"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-400"
                }`}
                title={tr.pipelineView}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setView("list")}
                className={`p-2 rounded-lg ${
                  view === "list"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-400"
                }`}
                title={tr.listView}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-3 border-b border-slate-100 flex gap-2 overflow-x-auto">
          {["All", ...stages].map((stage) => (
            <button
              key={stage}
              onClick={() => setActiveStage(stage)}
              className={`shrink-0 px-3 py-2 rounded-lg text-xs font-semibold ${
                activeStage === stage
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {stage === "All" ? tr.all : getStageLabel(stage)}
              <span className="ml-1.5 opacity-60">
                {stage === "All"
                  ? deals.length
                  : deals.filter((deal) => deal.stage === stage).length}
              </span>
            </button>
          ))}
        </div>

        {view === "pipeline" ? (
          <div className="p-5 sm:p-6 overflow-x-auto">
            <div className="flex gap-4 min-w-[1050px]">
              {stages.map((stage) => {
                const stageDeals = filteredDeals.filter(
                  (deal) => deal.stage === stage,
                );

                const stageValue = stageDeals.reduce(
                  (sum, deal) => sum + deal.value,
                  0,
                );

                return (
                  <div key={stage} className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            stage === "Won"
                              ? "bg-emerald-500"
                              : stage === "Lost"
                                ? "bg-red-500"
                                : stage === "Negotiation"
                                  ? "bg-amber-500"
                                  : stage === "Proposal"
                                    ? "bg-violet-500"
                                    : stage === "Qualified"
                                      ? "bg-blue-500"
                                      : "bg-slate-400"
                          }`}
                        />
                        <h3 className="text-xs font-bold text-slate-700">
                          {getStageLabel(stage)}
                        </h3>
                        <span className="text-[10px] text-slate-400">
                          {stageDeals.length}
                        </span>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-400 mb-3">
                      ${stageValue.toLocaleString("en-US")}
                    </p>

                    <div className="space-y-3 min-h-[150px]">
                      {stageDeals.map((deal) => (
                        <motion.div
                          layout
                          key={deal.id}
                          className="relative bg-slate-50/80 hover:bg-white border border-slate-100 hover:border-blue-200 rounded-xl p-3.5 transition-all hover:shadow-md hover:shadow-slate-200/50"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-xs font-bold text-slate-800 leading-relaxed">
                                {deal.title}
                              </p>
                              <p className="text-[10px] text-slate-400 mt-1">
                                {deal.company}
                              </p>
                            </div>
                            {actionMenu(deal)}
                          </div>

                          <p className="text-sm font-bold text-slate-900 mt-4">
                            ${deal.value.toLocaleString("en-US")}
                          </p>

                          <div className="mt-3">
                            <div className="flex justify-between text-[9px] text-slate-400 mb-1.5">
                              <span>{tr.probability}</span>
                              <span>{deal.probability}%</span>
                            </div>
                            <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-blue-500 rounded-full"
                                style={{ width: `${deal.probability}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-200/70">
                            <div className="flex items-center gap-1.5">
                              <div
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-bold ${deal.color}`}
                              >
                                {deal.initials}
                              </div>
                              <span className="text-[9px] text-slate-500">
                                {deal.owner}
                              </span>
                            </div>
                            <span className="text-[9px] text-slate-400">
                              {deal.closing || tr.noDate}
                            </span>
                          </div>
                        </motion.div>
                      ))}

                      {stageDeals.length === 0 && (
                        <div className="border border-dashed border-slate-200 rounded-xl py-8 text-center">
                          <p className="text-[10px] text-slate-400">
                            {tr.noDealsHere}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead>
                <tr className="bg-slate-50/70">
                  {[
                    tr.deal,
                    tr.contact,
                    tr.value,
                    tr.stage,
                    tr.probability,
                    tr.closingDate,
                    tr.action,
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-3.5 text-[10px] font-bold uppercase tracking-wider text-slate-400"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDeals.map((deal) => (
                  <tr key={deal.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <p className="text-xs font-bold text-slate-800">
                        {deal.title}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1">
                        {deal.company}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-600">
                      {deal.contact}
                    </td>
                    <td className="px-5 py-4 text-xs font-bold text-slate-800">
                      ${deal.value.toLocaleString("en-US")}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={deal.stage}
                        onChange={(e) => updateStage(deal, e.target.value)}
                        className={`px-2.5 py-1.5 rounded-full text-[10px] font-semibold border-0 outline-none ${stageStyles[deal.stage]}`}
                      >
                        {stages.map((stage) => (
                          <option key={stage} value={stage}>
                            {getStageLabel(stage)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-600">
                      {deal.probability}%
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-500">
                      {deal.closing || "—"}
                    </td>
                    <td className="px-5 py-4">{actionMenu(deal)}</td>
                  </tr>
                ))}
                {filteredDeals.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="py-16 text-center text-sm text-slate-400"
                    >
                      {tr.noDealsFound}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <div className="px-5 py-4 border-t border-slate-100 flex justify-between items-center">
          <p className="text-xs text-slate-400">
            {tr.showing}{" "}
            <strong className="text-slate-700">{filteredDeals.length}</strong>{" "}
            {tr.of} <strong className="text-slate-700">{deals.length}</strong>{" "}
            {tr.deals.toLowerCase()}
          </p>
          <span className="text-xs text-slate-400">{tr.demoData}</span>
        </div>
      </div>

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
                    {editingDeal ? tr.editTitle : tr.createTitle}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {editingDeal ? tr.updateDescription : tr.createDescription}
                  </p>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-lg text-slate-400 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSaveDeal} className="p-5 space-y-4">
                {[
                  {
                    label: tr.dealName,
                    key: "title",
                    placeholder: tr.placeholderDeal,
                  },
                  {
                    label: tr.company,
                    key: "company",
                    placeholder: tr.placeholderCompany,
                  },
                  {
                    label: tr.contactPerson,
                    key: "contact",
                    placeholder: tr.placeholderContact,
                  },
                  {
                    label: tr.dealValue,
                    key: "value",
                    placeholder: "15000",
                    type: "number",
                  },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {field.label}
                    </label>
                    <input
                      required
                      type={field.type || "text"}
                      min={field.type === "number" ? "0" : undefined}
                      value={newDeal[field.key]}
                      onChange={(e) =>
                        setNewDeal((prev) => ({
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
                    {tr.closingDateLabel}
                  </label>
                  <input
                    type="date"
                    value={newDeal.closing}
                    onChange={(e) =>
                      setNewDeal((prev) => ({
                        ...prev,
                        closing: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {tr.salesStage}
                  </label>
                  <select
                    value={newDeal.stage}
                    onChange={(e) =>
                      setNewDeal((prev) => ({ ...prev, stage: e.target.value }))
                    }
                    className={inputClass}
                  >
                    {stages.map((stage) => (
                      <option key={stage} value={stage}>
                        {getStageLabel(stage)}
                      </option>
                    ))}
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
                    {editingDeal ? tr.saveChanges : tr.saveDeal}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {viewDeal && (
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
                    {tr.detailsTitle}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {tr.completeInformation}
                  </p>
                </div>
                <button
                  onClick={() => setViewDeal(null)}
                  className="p-2 rounded-lg text-slate-400 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-base font-bold ${viewDeal.color}`}
                  >
                    {viewDeal.initials}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {viewDeal.title}
                    </h3>
                    <p className="text-xs text-slate-500">{viewDeal.company}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      label: tr.company,
                      value: viewDeal.company,
                      icon: Building2,
                    },
                    {
                      label: tr.contactPerson,
                      value: viewDeal.contact,
                      icon: UserRound,
                    },
                    {
                      label: tr.dealOwner,
                      value: viewDeal.owner,
                      icon: UserRound,
                    },
                    {
                      label: tr.closingDateLabel,
                      value: viewDeal.closing || tr.notSet,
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
                      {tr.dealValueLabel}
                    </p>
                    <p className="text-xl font-bold text-blue-700 mt-1">
                      ${viewDeal.value.toLocaleString("en-US")}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`px-3 py-1.5 rounded-full text-[10px] font-bold ${stageStyles[viewDeal.stage]}`}
                    >
                      {getStageLabel(viewDeal.stage)}
                    </span>
                    <p className="text-[10px] text-slate-500 mt-2">
                      {viewDeal.probability}% {tr.probability}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => openEditModal(viewDeal)}
                  className="w-full mt-5 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <Pencil size={15} />
                  {tr.editDeal}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {deleteDeal && (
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
                {tr.deleteConfirmation} <strong>{deleteDeal.title}</strong>?{" "}
                {tr.deleteWarning}
              </p>
              <div className="flex gap-2 mt-6">
                <button
                  onClick={() => setDeleteDeal(null)}
                  className="flex-1 h-10 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  {tr.cancel}
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
                >
                  {tr.deleteDeal}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Deals;
