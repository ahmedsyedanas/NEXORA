import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  SlidersHorizontal,
  Download,
  MoreHorizontal,
  Phone,
  Building2,
  Users,
  UserPlus,
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  Eye,
  Pencil,
  Copy,
  Trash2,
  Mail,
  BriefcaseBusiness,
  CalendarDays,
  AlertTriangle,
} from "lucide-react";
import { useToast } from "../../components/common/ToastProvider";
import { useTranslation } from "react-i18next";

const initialContacts = [
  {
    id: 1,
    name: "Olivia Rhye",
    email: "olivia@acme.com",
    company: "Acme Inc.",
    role: "Product Designer",
    phone: "+1 202 555 0142",
    status: "Customer",
    date: "Dec 18, 2026",
    initials: "OR",
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: 2,
    name: "Phoenix Baker",
    email: "phoenix@google.com",
    company: "Google",
    role: "Marketing Manager",
    phone: "+1 202 555 0184",
    status: "Lead",
    date: "Dec 17, 2026",
    initials: "PB",
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: 3,
    name: "Lana Steiner",
    email: "lana@microsoft.com",
    company: "Microsoft",
    role: "UX Researcher",
    phone: "+1 202 555 0128",
    status: "Customer",
    date: "Dec 16, 2026",
    initials: "LS",
    color: "bg-pink-100 text-pink-700",
  },
  {
    id: 4,
    name: "Demi Wilkinson",
    email: "demi@amazon.com",
    company: "Amazon",
    role: "Growth Lead",
    phone: "+1 202 555 0193",
    status: "Prospect",
    date: "Dec 15, 2026",
    initials: "DW",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 5,
    name: "Candice Wu",
    email: "candice@figma.com",
    company: "Figma",
    role: "Design Director",
    phone: "+1 202 555 0167",
    status: "Lead",
    date: "Dec 14, 2026",
    initials: "CW",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    id: 6,
    name: "Natali Craig",
    email: "natali@airbnb.com",
    company: "Airbnb",
    role: "Sales Executive",
    phone: "+1 202 555 0119",
    status: "Customer",
    date: "Dec 13, 2026",
    initials: "NC",
    color: "bg-amber-100 text-amber-700",
  },
  {
    id: 7,
    name: "Drew Cano",
    email: "drew@stripe.com",
    company: "Stripe",
    role: "Account Manager",
    phone: "+1 202 555 0172",
    status: "Prospect",
    date: "Dec 12, 2026",
    initials: "DC",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    id: 8,
    name: "Orlando Diggs",
    email: "orlando@notion.com",
    company: "Notion",
    role: "Business Analyst",
    phone: "+1 202 555 0136",
    status: "Lead",
    date: "Dec 11, 2026",
    initials: "OD",
    color: "bg-rose-100 text-rose-700",
  },
];

const statusStyles = {
  Customer: "bg-emerald-50 text-emerald-700",
  Lead: "bg-blue-50 text-blue-700",
  Prospect: "bg-amber-50 text-amber-700",
};

const emptyForm = {
  name: "",
  email: "",
  company: "",
  role: "",
  phone: "",
};

const colors = [
  "bg-purple-100 text-purple-700",
  "bg-orange-100 text-orange-700",
  "bg-pink-100 text-pink-700",
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
];

const translations = {
  de: {
    workspace: "Arbeitsbereich",
    title: "Kontakte",
    description:
      "Verwalten Sie Ihre Geschäftskontakte und behalten Sie alle Gespräche im Überblick.",
    export: "Exportieren",
    addContact: "Kontakt hinzufügen",
    totalContacts: "Kontakte insgesamt",
    customers: "Kunden",
    newLeads: "Neue Interessenten",
    prospects: "Potenzielle Kunden",
    workspaceCount: "Im gesamten Arbeitsbereich",
    activeRelationships: "Aktive Kundenbeziehungen",
    potentialCustomers: "Mögliche Neukunden",
    inPipeline: "In Ihrer Vertriebspipeline",
    allContacts: "Alle Kontakte",
    directoryDescription: "Die vollständige Übersicht Ihrer Geschäftskontakte.",
    search: "Kontakte suchen...",
    filters: "Filter",
    lead: "Interessent",
    customer: "Kunde",
    prospect: "Potentieller Kunde",
    selected: "Kontakt(e) ausgewählt",
    deleteSelected: "Ausgewählte löschen",
    clearSelection: "Auswahl aufheben",
    name: "Name",
    company: "Unternehmen",
    phone: "Telefon",
    status: "Status",
    added: "Hinzugefügt",
    actions: "Aktionen",
    contactActions: "Kontaktaktionen",
    viewDetails: "Details ansehen",
    editContact: "Kontakt bearbeiten",
    duplicate: "Duplizieren",
    deleteContact: "Kontakt löschen",
    noContacts: "Keine Kontakte gefunden",
    tryAnotherSearch:
      "Versuchen Sie eine andere Suche oder einen anderen Filter.",
    showing: "Angezeigt",
    of: "von",
    contacts: "Kontakten",
    previous: "Zurück",
    next: "Weiter",
    editTitle: "Kontakt bearbeiten",
    addTitle: "Neuen Kontakt hinzufügen",
    updateDescription: "Aktualisieren Sie die Kontaktinformationen.",
    addDescription: "Geben Sie die Kontaktdaten ein.",
    fullName: "Vollständiger Name",
    email: "E-Mail-Adresse",
    jobTitle: "Position",
    phoneNumber: "Telefonnummer",
    cancel: "Abbrechen",
    saveChanges: "Änderungen speichern",
    saveContact: "Kontakt speichern",
    profile: "KONTAKTPROFIL",
    noJobTitle: "Keine Position angegeben",
    notProvided: "Nicht angegeben",
    deleteTitle: "Kontakt löschen?",
    deleteConfirmation:
      "Möchten Sie diesen Kontakt wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.",
    yesDelete: "Ja, löschen",
    enterNameEmail:
      "Bitte geben Sie einen Namen und eine gültige E-Mail-Adresse ein.",
    updated: "wurde erfolgreich aktualisiert!",
    addedSuccess: "wurde erfolgreich hinzugefügt!",
    duplicated: "wurde erfolgreich dupliziert!",
    deleted: "wurde erfolgreich gelöscht!",
    selectedDeleted: "Ausgewählte Kontakte wurden gelöscht!",
    noExport: "Es gibt keine Kontakte zum Exportieren.",
    exported: "Kontakte wurden erfolgreich exportiert!",
    csvName: "Name",
    csvEmail: "E-Mail",
    csvCompany: "Unternehmen",
    csvRole: "Position",
    csvPhone: "Telefon",
    csvStatus: "Status",
    justNow: "Gerade eben",
    namePlaceholder: "z. B. Alex Morgan",
    emailPlaceholder: "alex@company.com",
    companyPlaceholder: "Name des Unternehmens",
    rolePlaceholder: "z. B. Marketing Manager",
  },

  en: {
    workspace: "Workspace",
    title: "Contacts",
    description:
      "Manage your relationships and keep every conversation organized.",
    export: "Export",
    addContact: "Add Contact",
    totalContacts: "Total contacts",
    customers: "Customers",
    newLeads: "New leads",
    prospects: "Prospects",
    workspaceCount: "Across your workspace",
    activeRelationships: "Active relationships",
    potentialCustomers: "Potential customers",
    inPipeline: "In your pipeline",
    allContacts: "All contacts",
    directoryDescription:
      "A complete directory of your business relationships.",
    search: "Search contacts...",
    filters: "Filters",
    lead: "Lead",
    customer: "Customer",
    prospect: "Prospect",
    selected: "contact(s) selected",
    deleteSelected: "Delete selected",
    clearSelection: "Clear selection",
    name: "Name",
    company: "Company",
    phone: "Phone",
    status: "Status",
    added: "Added",
    actions: "Actions",
    contactActions: "Contact actions",
    viewDetails: "View details",
    editContact: "Edit contact",
    duplicate: "Duplicate",
    deleteContact: "Delete contact",
    noContacts: "No contacts found",
    tryAnotherSearch: "Try another search or filter.",
    showing: "Showing",
    of: "of",
    contacts: "contacts",
    previous: "Previous",
    next: "Next",
    editTitle: "Edit contact",
    addTitle: "Add new contact",
    updateDescription: "Update the contact information below.",
    addDescription: "Enter the contact details below.",
    fullName: "Full name",
    email: "Email address",
    jobTitle: "Job title",
    phoneNumber: "Phone number",
    cancel: "Cancel",
    saveChanges: "Save changes",
    saveContact: "Save contact",
    profile: "CONTACT PROFILE",
    noJobTitle: "No job title",
    notProvided: "Not provided",
    deleteTitle: "Delete contact?",
    deleteConfirmation:
      "Are you sure you want to delete this contact? This action cannot be undone.",
    yesDelete: "Yes, delete",
    enterNameEmail: "Please enter a name and valid email address.",
    updated: "updated successfully!",
    addedSuccess: "added successfully!",
    duplicated: "duplicated successfully!",
    deleted: "deleted successfully!",
    selectedDeleted: "Selected contacts deleted successfully!",
    noExport: "There are no contacts to export.",
    exported: "Contacts exported successfully!",
    csvName: "Name",
    csvEmail: "Email",
    csvCompany: "Company",
    csvRole: "Role",
    csvPhone: "Phone",
    csvStatus: "Status",
    justNow: "Just now",
    namePlaceholder: "e.g. Alex Morgan",
    emailPlaceholder: "alex@company.com",
    companyPlaceholder: "Company name",
    rolePlaceholder: "e.g. Marketing Manager",
  },
};

const Contacts = () => {
  const { success, error } = useToast();
  const { i18n } = useTranslation();

  const location = useLocation();
  const navigate = useNavigate();

  const isGerman = i18n.language.startsWith("de");
  const tr = translations[isGerman ? "de" : "en"];

  const [contacts, setContacts] = useState(initialContacts);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All contacts");
  const [selected, setSelected] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [viewContact, setViewContact] = useState(null);
  const [deleteContact, setDeleteContact] = useState(null);
  const [openActionId, setOpenActionId] = useState(null);
  const [newContact, setNewContact] = useState(emptyForm);

  useEffect(() => {
    if (location.state?.openCreate) {
      setEditingContact(null);
      setNewContact(emptyForm);
      setShowModal(true);

      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [location.key, location.pathname, location.state, navigate]);

  const filterLabels = {
    "All contacts": tr.allContacts,
    Customers: tr.customers,
    Leads: isGerman ? "Interessenten" : "Leads",
    Prospects: tr.prospects,
  };

  const statusLabels = {
    Customer: tr.customer,
    Lead: tr.lead,
    Prospect: tr.prospect,
  };

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const matchesSearch = [
        contact.name,
        contact.email,
        contact.company,
        contact.role,
      ].some((value) =>
        (value || "").toLowerCase().includes(search.toLowerCase()),
      );

      const matchesFilter =
        activeFilter === "All contacts" ||
        contact.status === activeFilter.slice(0, -1);

      return matchesSearch && matchesFilter;
    });
  }, [contacts, search, activeFilter]);

  const counts = {
    all: contacts.length,
    customers: contacts.filter((c) => c.status === "Customer").length,
    leads: contacts.filter((c) => c.status === "Lead").length,
    prospects: contacts.filter((c) => c.status === "Prospect").length,
  };

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleSelectAll = () => {
    if (
      filteredContacts.length > 0 &&
      filteredContacts.every((contact) => selected.includes(contact.id))
    ) {
      setSelected((prev) =>
        prev.filter(
          (id) => !filteredContacts.some((contact) => contact.id === id),
        ),
      );
    } else {
      setSelected((prev) => [
        ...new Set([...prev, ...filteredContacts.map((contact) => contact.id)]),
      ]);
    }
  };

  const openAddModal = () => {
    setEditingContact(null);
    setNewContact(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (contact) => {
    setEditingContact(contact);
    setNewContact({
      name: contact.name,
      email: contact.email,
      company: contact.company,
      role: contact.role,
      phone: contact.phone,
    });
    setOpenActionId(null);
    setShowModal(true);
  };

  const handleSaveContact = (e) => {
    e.preventDefault();

    if (!newContact.name.trim() || !newContact.email.trim()) {
      error(tr.enterNameEmail);
      return;
    }

    const initials = newContact.name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    if (editingContact) {
      setContacts((prev) =>
        prev.map((contact) =>
          contact.id === editingContact.id
            ? {
                ...contact,
                ...newContact,
                initials,
              }
            : contact,
        ),
      );

      success(`${newContact.name} ${tr.updated}`);
    } else {
      const contact = {
        ...newContact,
        id: Date.now(),
        status: "Lead",
        date: tr.justNow,
        initials: initials || "NC",
        color: colors[contacts.length % colors.length],
      };

      setContacts((prev) => [contact, ...prev]);
      setActiveFilter("All contacts");
      setSearch("");

      success(`${newContact.name} ${tr.addedSuccess}`);
    }

    setNewContact(emptyForm);
    setEditingContact(null);
    setShowModal(false);
  };

  const duplicateContact = (contact) => {
    const duplicate = {
      ...contact,
      id: Date.now(),
      name: `${contact.name} (Copy)`,
      email: contact.email,
      date: tr.justNow,
    };

    setContacts((prev) => [duplicate, ...prev]);
    setOpenActionId(null);
    success(`${contact.name} ${tr.duplicated}`);
  };

  const confirmDelete = () => {
    if (!deleteContact) return;

    setContacts((prev) =>
      prev.filter((contact) => contact.id !== deleteContact.id),
    );

    setSelected((prev) => prev.filter((id) => id !== deleteContact.id));

    success(`${deleteContact.name} ${tr.deleted}`);
    setDeleteContact(null);
  };

  const exportContacts = () => {
    if (!contacts.length) {
      error(tr.noExport);
      return;
    }

    const headers = [
      tr.csvName,
      tr.csvEmail,
      tr.csvCompany,
      tr.csvRole,
      tr.csvPhone,
      tr.csvStatus,
    ];

    const rows = contacts.map((contact) =>
      [
        contact.name,
        contact.email,
        contact.company,
        contact.role,
        contact.phone,
        statusLabels[contact.status],
      ]
        .map((value) => `"${String(value || "").replace(/"/g, '""')}"`)
        .join(","),
    );

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nexora-contacts.csv";
    link.click();
    URL.revokeObjectURL(url);

    success(tr.exported);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingContact(null);
    setNewContact(emptyForm);
  };

  const formatDate = (date) => {
    if (!isGerman || date === "Just now" || date === "Gerade eben") {
      return date;
    }

    const months = {
      Jan: "Jan",
      Feb: "Feb",
      Mar: "Mär",
      Apr: "Apr",
      May: "Mai",
      Jun: "Jun",
      Jul: "Jul",
      Aug: "Aug",
      Sep: "Sep",
      Oct: "Okt",
      Nov: "Nov",
      Dec: "Dez",
    };

    return date.replace(
      /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/,
      (month) => months[month] || month,
    );
  };

  return (
    <div
      className="space-y-7"
      onClick={() => openActionId && setOpenActionId(null)}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
            <span>{tr.workspace}</span>
            <span>/</span>
            <span className="text-blue-600 font-medium">{tr.title}</span>
          </div>

          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900">
            {tr.title}
          </h1>

          <p className="text-sm text-slate-500 mt-1">{tr.description}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportContacts}
            className="flex items-center justify-center gap-2 h-10 px-4 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <Download size={15} />
            {tr.export}
          </button>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-lg shadow-blue-600/20"
          >
            <Plus size={16} />
            {tr.addContact}
          </button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {[
          {
            label: tr.totalContacts,
            value: counts.all,
            icon: Users,
            color: "bg-blue-50 text-blue-600",
            note: tr.workspaceCount,
          },
          {
            label: tr.customers,
            value: counts.customers,
            icon: Building2,
            color: "bg-emerald-50 text-emerald-600",
            note: tr.activeRelationships,
          },
          {
            label: tr.newLeads,
            value: counts.leads,
            icon: UserPlus,
            color: "bg-violet-50 text-violet-600",
            note: tr.potentialCustomers,
          },
          {
            label: tr.prospects,
            value: counts.prospects,
            icon: Users,
            color: "bg-amber-50 text-amber-600",
            note: tr.inPipeline,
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

      {/* Contacts Table */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm shadow-slate-200/40 overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {tr.allContacts}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {tr.directoryDescription}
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

              <div className="h-10 px-3 flex items-center gap-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-500">
                <SlidersHorizontal size={15} />
                {tr.filters}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-1">
            {[
              { label: "All contacts", count: counts.all },
              { label: "Customers", count: counts.customers },
              { label: "Leads", count: counts.leads },
              { label: "Prospects", count: counts.prospects },
            ].map((filter) => (
              <button
                key={filter.label}
                onClick={() => setActiveFilter(filter.label)}
                className={`shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeFilter === filter.label
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                {filterLabels[filter.label]}
                <span className="text-[10px] opacity-70">{filter.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Toolbar */}
        {selected.length > 0 && (
          <div className="px-5 py-3 bg-blue-50 border-b border-blue-100 flex items-center justify-between">
            <p className="text-xs font-semibold text-blue-700">
              {selected.length} {tr.selected}
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setContacts((prev) =>
                    prev.filter((contact) => !selected.includes(contact.id)),
                  );
                  setSelected([]);
                  success(tr.selectedDeleted);
                }}
                className="text-xs font-semibold text-rose-600 hover:text-rose-800"
              >
                {tr.deleteSelected}
              </button>

              <button
                onClick={() => setSelected([])}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800"
              >
                {tr.clearSelection}
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="bg-slate-50/70">
                <th className="px-5 py-3.5 w-12">
                  <input
                    type="checkbox"
                    checked={
                      filteredContacts.length > 0 &&
                      filteredContacts.every((contact) =>
                        selected.includes(contact.id),
                      )
                    }
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded border-slate-300 accent-blue-600"
                  />
                </th>

                {[tr.name, tr.company, tr.phone, tr.status, tr.added].map(
                  (heading) => (
                    <th
                      key={heading}
                      className="px-3 py-3.5 text-[10px] font-bold uppercase tracking-wider text-slate-400"
                    >
                      {heading}
                    </th>
                  ),
                )}

                <th className="px-5 py-3.5 text-right text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {tr.actions}
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredContacts.map((contact) => (
                <tr
                  key={contact.id}
                  className="group hover:bg-slate-50/70 transition-colors"
                >
                  <td className="px-5 py-4">
                    <input
                      type="checkbox"
                      checked={selected.includes(contact.id)}
                      onChange={() => toggleSelect(contact.id)}
                      className="w-4 h-4 rounded border-slate-300 accent-blue-600"
                    />
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${contact.color}`}
                      >
                        {contact.initials}
                      </div>

                      <div>
                        <p className="text-xs font-bold text-slate-800">
                          {contact.name}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          {contact.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-4">
                    <p className="text-xs font-semibold text-slate-700">
                      {contact.company || "—"}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {contact.role || "—"}
                    </p>
                  </td>

                  <td className="px-3 py-4">
                    <span className="text-xs text-slate-500">
                      {contact.phone || "—"}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${statusStyles[contact.status] || "bg-slate-100 text-slate-600"}`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5" />
                      {statusLabels[contact.status]}
                    </span>
                  </td>

                  <td className="px-3 py-4 text-xs text-slate-500">
                    {formatDate(contact.date)}
                  </td>

                  <td className="px-5 py-4 text-right relative">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenActionId(
                          openActionId === contact.id ? null : contact.id,
                        );
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        openActionId === contact.id
                          ? "text-blue-600 bg-blue-50"
                          : "text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                      }`}
                      title={tr.contactActions}
                    >
                      <MoreHorizontal size={19} />
                    </button>

                    <AnimatePresence>
                      {openActionId === contact.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-8 top-12 z-30 w-48 bg-white rounded-xl border border-slate-100 shadow-xl shadow-slate-900/10 p-1.5 text-left"
                        >
                          <p className="px-3 py-2 text-[9px] uppercase tracking-wider font-bold text-slate-400">
                            {tr.contactActions}
                          </p>

                          <button
                            onClick={() => {
                              setViewContact(contact);
                              setOpenActionId(null);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                          >
                            <Eye size={15} /> {tr.viewDetails}
                          </button>

                          <button
                            onClick={() => openEditModal(contact)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                          >
                            <Pencil size={15} /> {tr.editContact}
                          </button>

                          <button
                            onClick={() => duplicateContact(contact)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                          >
                            <Copy size={15} /> {tr.duplicate}
                          </button>

                          <div className="h-px bg-slate-100 my-1" />

                          <button
                            onClick={() => {
                              setDeleteContact(contact);
                              setOpenActionId(null);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 size={15} /> {tr.deleteContact}
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </td>
                </tr>
              ))}

              {filteredContacts.length === 0 && (
                <tr>
                  <td colSpan="7" className="py-16 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
                      <Users size={21} className="text-slate-400" />
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
                      {tr.noContacts}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {tr.tryAnotherSearch}
                    </p>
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
              {filteredContacts.length}
            </span>{" "}
            {tr.of}{" "}
            <span className="font-semibold text-slate-700">
              {contacts.length}
            </span>{" "}
            {tr.contacts}
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled
              className="h-8 px-3 rounded-lg border border-slate-200 text-xs text-slate-300 flex items-center gap-1"
            >
              <ChevronLeft size={14} /> {tr.previous}
            </button>
            <button className="w-8 h-8 rounded-lg bg-blue-600 text-white text-xs font-semibold">
              1
            </button>
            <button
              disabled
              className="h-8 px-3 rounded-lg border border-slate-200 text-xs text-slate-300 flex items-center gap-1"
            >
              {tr.next} <ChevronRight size={14} />
            </button>
          </div>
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
                    {editingContact ? tr.editTitle : tr.addTitle}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {editingContact ? tr.updateDescription : tr.addDescription}
                  </p>
                </div>

                <button
                  onClick={closeModal}
                  className="p-2 rounded-lg text-slate-400 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSaveContact} className="p-5 space-y-4">
                {[
                  {
                    label: tr.fullName,
                    key: "name",
                    placeholder: tr.namePlaceholder,
                    required: true,
                  },
                  {
                    label: tr.email,
                    key: "email",
                    placeholder: tr.emailPlaceholder,
                    required: true,
                  },
                  {
                    label: tr.company,
                    key: "company",
                    placeholder: tr.companyPlaceholder,
                  },
                  {
                    label: tr.jobTitle,
                    key: "role",
                    placeholder: tr.rolePlaceholder,
                  },
                  {
                    label: tr.phoneNumber,
                    key: "phone",
                    placeholder: "+1 202 555 0100",
                  },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {field.label}
                    </label>

                    <input
                      required={field.required}
                      type={field.key === "email" ? "email" : "text"}
                      value={newContact[field.key]}
                      onChange={(e) =>
                        setNewContact((prev) => ({
                          ...prev,
                          [field.key]: e.target.value,
                        }))
                      }
                      placeholder={field.placeholder}
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs outline-none focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-50"
                    />
                  </div>
                ))}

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
                    {editingContact ? tr.saveChanges : tr.saveContact}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View Details Modal */}
      <AnimatePresence>
        {viewContact && (
          <div className="fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-semibold text-blue-100">
                    {tr.profile}
                  </span>
                  <button
                    onClick={() => setViewContact(null)}
                    className="p-2 rounded-lg hover:bg-white/10"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex items-center gap-4 mt-5">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold ${viewContact.color}`}
                  >
                    {viewContact.initials}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{viewContact.name}</h2>
                    <p className="text-sm text-blue-100 mt-1">
                      {viewContact.role || tr.noJobTitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-5">
                {[
                  {
                    icon: Mail,
                    label: tr.email,
                    value: viewContact.email,
                  },
                  {
                    icon: Phone,
                    label: tr.phone,
                    value: viewContact.phone || tr.notProvided,
                  },
                  {
                    icon: Building2,
                    label: tr.company,
                    value: viewContact.company || tr.notProvided,
                  },
                  {
                    icon: BriefcaseBusiness,
                    label: tr.jobTitle,
                    value: viewContact.role || tr.notProvided,
                  },
                  {
                    icon: CalendarDays,
                    label: tr.added,
                    value: formatDate(viewContact.date),
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-50 text-slate-500 flex items-center justify-center">
                        <Icon size={16} />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400">
                          {item.label}
                        </p>
                        <p className="text-xs font-semibold text-slate-700 mt-0.5">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold ${statusStyles[viewContact.status] || "bg-slate-100 text-slate-600"}`}
                  >
                    {statusLabels[viewContact.status]}
                  </span>

                  <button
                    onClick={() => {
                      const contact = viewContact;
                      setViewContact(null);
                      openEditModal(contact);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
                  >
                    <Pencil size={14} /> {tr.editContact}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteContact && (
          <div className="fixed inset-0 z-[110] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
                <AlertTriangle size={23} />
              </div>

              <h2 className="text-lg font-bold text-slate-900">
                {tr.deleteTitle}
              </h2>

              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                {tr.deleteConfirmation}{" "}
                <strong className="text-slate-800">{deleteContact.name}</strong>
              </p>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setDeleteContact(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  {tr.cancel}
                </button>

                <button
                  onClick={confirmDelete}
                  className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
                >
                  {tr.yesDelete}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Contacts;
