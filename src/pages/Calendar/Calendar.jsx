import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  CalendarDays,
  Clock3,
  MapPin,
  X,
  CalendarCheck,
  MoreHorizontal,
  Eye,
  Pencil,
  Copy,
  Trash2,
  AlertTriangle,
  Download,
} from "lucide-react";
import { useToast } from "../../components/common/ToastProvider";

const today = new Date();
today.setHours(0, 0, 0, 0);

const toISO = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const initialEvents = [
  {
    id: 1,
    title: "Weekly Sales Meeting",
    date: toISO(new Date(today.getFullYear(), today.getMonth(), 8)),
    time: "09:30",
    category: "Meeting",
    location: "Conference Room",
    description: "Review weekly sales performance and targets.",
  },
  {
    id: 2,
    title: "Client Discovery Call",
    date: toISO(new Date(today.getFullYear(), today.getMonth(), 12)),
    time: "11:00",
    category: "Call",
    location: "Google Meet",
    description: "Discuss requirements with a potential client.",
  },
  {
    id: 3,
    title: "Product Demo",
    date: toISO(new Date(today.getFullYear(), today.getMonth(), 16)),
    time: "14:00",
    category: "Meeting",
    location: "Online",
    description: "Demonstrate the latest product features.",
  },
  {
    id: 4,
    title: "Team Planning",
    date: toISO(new Date(today.getFullYear(), today.getMonth(), 20)),
    time: "10:00",
    category: "Team",
    location: "Main Office",
    description: "Plan upcoming projects and team priorities.",
  },
  {
    id: 5,
    title: "Follow-up with Acme",
    date: toISO(new Date(today.getFullYear(), today.getMonth(), 24)),
    time: "15:30",
    category: "Call",
    location: "Phone Call",
    description: "Follow up on the pending proposal.",
  },
  {
    id: 6,
    title: "Monthly Review",
    date: toISO(new Date(today.getFullYear(), today.getMonth(), 28)),
    time: "13:00",
    category: "Meeting",
    location: "Conference Room",
    description: "Monthly business performance review.",
  },
];

const emptyEvent = {
  title: "",
  date: toISO(today),
  time: "10:00",
  category: "Meeting",
  location: "",
  description: "",
};

const categoryStyles = {
  Meeting: {
    badge: "bg-blue-50 text-blue-700",
    dot: "bg-blue-500",
    block: "bg-blue-50 border-blue-100 text-blue-700",
  },
  Call: {
    badge: "bg-violet-50 text-violet-700",
    dot: "bg-violet-500",
    block: "bg-violet-50 border-violet-100 text-violet-700",
  },
  Team: {
    badge: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
    block: "bg-emerald-50 border-emerald-100 text-emerald-700",
  },
  Other: {
    badge: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
    block: "bg-amber-50 border-amber-100 text-amber-700",
  },
};

const translations = {
  de: {
    workspace: "Arbeitsbereich",
    calendar: "Kalender",
    description: "Behalten Sie Ihre Termine und wichtigen Ereignisse im Blick.",
    export: "Exportieren",
    createEvent: "Termin erstellen",
    eventsMonth: "Termine in diesem Monat",
    scheduledIn: "Geplant im",
    upcomingEvents: "Bevorstehende Termine",
    nextActivities: "Als Nächstes geplant",
    selectedDay: "Ausgewählter Tag",
    eventsSelected: "Termine am ausgewählten Datum",
    monthlyOverview: "Monatsübersicht",
    today: "Heute",
    dailySchedule: "Ihr Tagesplan",
    noEvents: "Keine Termine geplant",
    freeTime: "Genießen Sie Ihre freie Zeit!",
    whatsNext: "Was steht als Nächstes an?",
    noUpcoming: "Keine bevorstehenden Termine.",
    categories: "Terminkategorien",
    allCategories: "Alle Kategorien",
    meeting: "Besprechung",
    call: "Anruf",
    team: "Team",
    other: "Sonstiges",
    viewDetails: "Details anzeigen",
    editEvent: "Termin bearbeiten",
    duplicate: "Duplizieren",
    deleteEvent: "Termin löschen",
    eventActions: "Terminaktionen",
    newEvent: "Neuen Termin erstellen",
    updateDetails: "Aktualisieren Sie Ihre Termindetails.",
    addEvent: "Fügen Sie einen neuen Termin zu Ihrem Kalender hinzu.",
    eventTitle: "Terminname",
    date: "Datum",
    time: "Uhrzeit",
    category: "Kategorie",
    location: "Ort",
    eventDescription: "Beschreibung",
    titlePlaceholder: "z. B. Kundengespräch",
    locationPlaceholder: "z. B. Konferenzraum / Google Meet",
    descriptionPlaceholder: "Termindetails hinzufügen...",
    cancel: "Abbrechen",
    saveChanges: "Änderungen speichern",
    saveEvent: "Termin speichern",
    eventDetails: "TERMINDETAILS",
    eventOverview: "Terminübersicht",
    noDescription: "Keine Beschreibung vorhanden.",
    notSpecified: "Nicht angegeben",
    close: "Schließen",
    deleteQuestion: "Diesen Termin löschen?",
    deleteWarning:
      "Dieser Termin wird dauerhaft aus Ihrem Kalender entfernt. Diese Aktion kann nicht rückgängig gemacht werden.",
    confirmDelete: "Termin löschen",
    noDate: "Kein Datum",
    more: "weitere",
    copy: "Kopie",
    enterTitle: "Bitte geben Sie einen Terminnamen und ein Datum ein.",
    updated: "Ihre Termindetails wurden erfolgreich aktualisiert.",
    eventUpdated: "Termin aktualisiert",
    created: "Der neue Termin wurde Ihrem Kalender hinzugefügt.",
    eventCreated: "Termin erstellt",
    duplicated: "Eine Kopie dieses Termins wurde erstellt.",
    eventDuplicated: "Termin dupliziert",
    deleted: "wurde gelöscht.",
    eventDeleted: "Termin gelöscht",
    noExport: "Es sind keine Termine zum Exportieren vorhanden.",
    exported: "Ihre Kalendertermine wurden exportiert.",
    exportComplete: "Export abgeschlossen",
    titleHeader: "Titel",
    dateHeader: "Datum",
    timeHeader: "Uhrzeit",
    categoryHeader: "Kategorie",
    locationHeader: "Ort",
    descriptionHeader: "Beschreibung",
  },
  en: {
    workspace: "Workspace",
    calendar: "Calendar",
    description: "Stay organized and keep track of your important events.",
    export: "Export",
    createEvent: "Create Event",
    eventsMonth: "Events this month",
    scheduledIn: "Scheduled in",
    upcomingEvents: "Upcoming Events",
    nextActivities: "Next scheduled activities",
    selectedDay: "Selected Day",
    eventsSelected: "Events on selected date",
    monthlyOverview: "Monthly schedule overview",
    today: "Today",
    dailySchedule: "Your daily schedule",
    noEvents: "No events scheduled",
    freeTime: "Enjoy your free time!",
    whatsNext: "What's coming next",
    noUpcoming: "No upcoming events.",
    categories: "Event Categories",
    allCategories: "All Categories",
    meeting: "Meeting",
    call: "Call",
    team: "Team",
    other: "Other",
    viewDetails: "View Details",
    editEvent: "Edit Event",
    duplicate: "Duplicate",
    deleteEvent: "Delete Event",
    eventActions: "Event actions",
    newEvent: "Create New Event",
    updateDetails: "Update your event details.",
    addEvent: "Add an event to your calendar.",
    eventTitle: "Event title",
    date: "Date",
    time: "Time",
    category: "Category",
    location: "Location",
    eventDescription: "Description",
    titlePlaceholder: "e.g. Client meeting",
    locationPlaceholder: "e.g. Conference Room / Google Meet",
    descriptionPlaceholder: "Add event details...",
    cancel: "Cancel",
    saveChanges: "Save Changes",
    saveEvent: "Save Event",
    eventDetails: "EVENT DETAILS",
    eventOverview: "Event Overview",
    noDescription: "No description provided.",
    notSpecified: "Not specified",
    close: "Close",
    deleteQuestion: "Delete this event?",
    deleteWarning:
      "This event will be permanently removed from your calendar. This action cannot be undone.",
    confirmDelete: "Delete Event",
    noDate: "No date",
    more: "more",
    copy: "Copy",
    enterTitle: "Please enter an event title and date.",
    updated: "Your event details have been updated.",
    eventUpdated: "Event Updated",
    created: "Your new event has been added to the calendar.",
    eventCreated: "Event Created",
    duplicated: "A copy of this event has been created.",
    eventDuplicated: "Event Duplicated",
    deleted: "has been deleted.",
    eventDeleted: "Event Deleted",
    noExport: "There are no events available to export.",
    exported: "Your calendar events have been exported.",
    exportComplete: "Export Complete",
    titleHeader: "Title",
    dateHeader: "Date",
    timeHeader: "Time",
    categoryHeader: "Category",
    locationHeader: "Location",
    descriptionHeader: "Description",
  },
};

function Calendar() {
  const { i18n } = useTranslation();
  const isGerman = i18n.language.startsWith("de");
  const tr = translations[isGerman ? "de" : "en"];
  const locale = isGerman ? "de-DE" : "en-US";

  const { success, error } = useToast();

  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(toISO(today));
  const [events, setEvents] = useState(initialEvents);

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [newEvent, setNewEvent] = useState(emptyEvent);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const formatDate = (date, options = {}) => {
    if (!date) return tr.noDate;
    return new Date(`${date}T00:00:00`).toLocaleDateString(locale, options);
  };

  const monthLabel = currentDate.toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
  });

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const totalDays = Math.ceil((startOffset + lastDay.getDate()) / 7) * 7;

    return Array.from({ length: totalDays }, (_, index) => {
      const date = new Date(year, month, index - startOffset + 1);
      return {
        date,
        iso: toISO(date),
        day: date.getDate(),
        currentMonth: date.getMonth() === month,
      };
    });
  }, [year, month]);

  const selectedEvents = events
    .filter((event) => event.date === selectedDate)
    .sort((a, b) => a.time.localeCompare(b.time));

  const upcomingEvents = [...events]
    .filter((event) => event.date >= toISO(today))
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    .slice(0, 5);

  const monthEvents = events.filter((event) => {
    const date = new Date(`${event.date}T00:00:00`);
    return date.getFullYear() === year && date.getMonth() === month;
  });

  const goToMonth = (offset) => {
    setCurrentDate(new Date(year, month + offset, 1));
  };

  const navigateToEvent = (event) => {
    setSelectedDate(event.date);
    const date = new Date(`${event.date}T00:00:00`);
    setCurrentDate(new Date(date.getFullYear(), date.getMonth(), 1));
  };

  const openNewEvent = () => {
    setModalMode("create");
    setSelectedEvent(null);
    setNewEvent({ ...emptyEvent, date: selectedDate });
    setShowModal(true);
  };

  const openEditModal = (event) => {
    setSelectedEvent(event);
    setNewEvent({
      title: event.title,
      date: event.date,
      time: event.time,
      category: event.category,
      location: event.location || "",
      description: event.description || "",
    });
    setModalMode("edit");
    setShowModal(true);
    setActiveMenu(null);
  };

  const openViewModal = (event) => {
    setSelectedEvent(event);
    setShowViewModal(true);
    setActiveMenu(null);
  };

  const saveEvent = (e) => {
    e.preventDefault();

    if (!newEvent.title.trim() || !newEvent.date) {
      error(tr.enterTitle);
      return;
    }

    const cleanedEvent = {
      ...newEvent,
      title: newEvent.title.trim(),
    };

    if (modalMode === "edit" && selectedEvent) {
      setEvents((current) =>
        current.map((event) =>
          event.id === selectedEvent.id ? { ...event, ...cleanedEvent } : event,
        ),
      );
      success(tr.updated, { title: tr.eventUpdated });
    } else {
      setEvents((current) => [...current, { ...cleanedEvent, id: Date.now() }]);
      success(tr.created, { title: tr.eventCreated });
    }

    setSelectedDate(cleanedEvent.date);
    const eventDate = new Date(`${cleanedEvent.date}T00:00:00`);
    setCurrentDate(new Date(eventDate.getFullYear(), eventDate.getMonth(), 1));
    setShowModal(false);
    setSelectedEvent(null);
    setNewEvent(emptyEvent);
  };

  const duplicateEvent = (event) => {
    const duplicate = {
      ...event,
      id: Date.now(),
      title: `${event.title} (${tr.copy})`,
    };

    setEvents((current) => [...current, duplicate]);
    setActiveMenu(null);
    navigateToEvent(duplicate);
    success(tr.duplicated, { title: tr.eventDuplicated });
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
    setActiveMenu(null);
  };

  const deleteEvent = () => {
    const event = events.find((item) => item.id === deleteId);
    setEvents((current) => current.filter((item) => item.id !== deleteId));

    if (selectedEvent?.id === deleteId) {
      setSelectedEvent(null);
      setShowViewModal(false);
    }

    setShowDeleteModal(false);
    setDeleteId(null);
    success(`"${event?.title || tr.calendar}" ${tr.deleted}`, {
      title: tr.eventDeleted,
    });
  };

  const exportEvents = () => {
    if (!events.length) {
      error(tr.noExport);
      return;
    }

    const headers = [
      tr.titleHeader,
      tr.dateHeader,
      tr.timeHeader,
      tr.categoryHeader,
      tr.locationHeader,
      tr.descriptionHeader,
    ];

    const rows = events.map((event) => [
      event.title,
      event.date,
      event.time,
      isGerman
        ? tr[event.category.toLowerCase()] || event.category
        : event.category,
      event.location,
      event.description,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nexora-calendar-events.csv";
    link.click();
    URL.revokeObjectURL(url);

    success(tr.exported, { title: tr.exportComplete });
  };

  const categoryLabel = (category) => tr[category.toLowerCase()] || category;

  const eventActions = [
    {
      label: tr.viewDetails,
      icon: Eye,
      action: (event) => openViewModal(event),
    },
    {
      label: tr.editEvent,
      icon: Pencil,
      action: (event) => openEditModal(event),
    },
    {
      label: tr.duplicate,
      icon: Copy,
      action: (event) => duplicateEvent(event),
    },
    {
      label: tr.deleteEvent,
      icon: Trash2,
      danger: true,
      action: (event) => confirmDelete(event.id),
    },
  ];

  const weekdays = isGerman
    ? ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]
    : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div
      className="space-y-7"
      onClick={() => activeMenu && setActiveMenu(null)}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-2">
            <span>{tr.workspace}</span>
            <span>/</span>
            <span className="text-blue-600">{tr.calendar}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {tr.calendar}
          </h1>
          <p className="text-sm text-slate-500 mt-1.5">{tr.description}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              exportEvents();
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-sm font-semibold"
          >
            <Download size={17} />
            {tr.export}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              openNewEvent();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/20"
          >
            <Plus size={18} />
            {tr.createEvent}
          </button>
        </div>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-medium">
                {tr.eventsMonth}
              </p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">
                {monthEvents.length}
              </h3>
            </div>
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <CalendarDays size={21} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">
            {tr.scheduledIn} {monthLabel}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-medium">
                {tr.upcomingEvents}
              </p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">
                {upcomingEvents.length}
              </h3>
            </div>
            <div className="w-11 h-11 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <Clock3 size={21} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">{tr.nextActivities}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-medium">
                {tr.selectedDay}
              </p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">
                {selectedEvents.length}
              </h3>
            </div>
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CalendarCheck size={21} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">{tr.eventsSelected}</p>
        </div>
      </div>

      {/* Main Calendar */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-5">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">{monthLabel}</h2>
              <p className="text-xs text-slate-400 mt-1">
                {tr.monthlyOverview}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setCurrentDate(
                    new Date(today.getFullYear(), today.getMonth(), 1),
                  );
                  setSelectedDate(toISO(today));
                }}
                className="px-3 py-2 text-xs font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                {tr.today}
              </button>
              <button
                onClick={() => goToMonth(-1)}
                className="w-9 h-9 flex items-center justify-center border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => goToMonth(1)}
                className="w-9 h-9 flex items-center justify-center border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Weekdays */}
          <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/60">
            {weekdays.map((day) => (
              <div
                key={day}
                className="py-3 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7">
            {calendarDays.map((day) => {
              const dayEvents = events
                .filter((event) => event.date === day.iso)
                .sort((a, b) => a.time.localeCompare(b.time));

              const isToday = day.iso === toISO(today);
              const isSelected = day.iso === selectedDate;

              return (
                <button
                  key={day.iso}
                  onClick={() => setSelectedDate(day.iso)}
                  className={`min-h-[105px] sm:min-h-[135px] p-1.5 sm:p-2 border-b border-r border-slate-100 text-left hover:bg-blue-50/40 transition-colors ${
                    !day.currentMonth ? "bg-slate-50/50" : "bg-white"
                  } ${isSelected ? "bg-blue-50/60" : ""}`}
                >
                  <div className="flex justify-center sm:justify-start">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-semibold ${
                        isToday
                          ? "bg-blue-600 text-white"
                          : isSelected
                            ? "bg-blue-100 text-blue-700"
                            : day.currentMonth
                              ? "text-slate-700"
                              : "text-slate-300"
                      }`}
                    >
                      {day.day}
                    </span>
                  </div>

                  <div className="mt-2 space-y-1">
                    {dayEvents.slice(0, 2).map((event) => (
                      <div
                        key={event.id}
                        className={`hidden sm:block truncate rounded-md border px-1.5 py-1 text-[10px] font-medium ${
                          categoryStyles[event.category]?.block ||
                          categoryStyles.Other.block
                        }`}
                      >
                        {event.time} {event.title}
                      </div>
                    ))}
                    {dayEvents.length > 0 && (
                      <div className="flex sm:hidden justify-center gap-1">
                        {dayEvents.slice(0, 3).map((event) => (
                          <span
                            key={event.id}
                            className={`w-1.5 h-1.5 rounded-full ${
                              categoryStyles[event.category]?.dot ||
                              categoryStyles.Other.dot
                            }`}
                          />
                        ))}
                      </div>
                    )}
                    {dayEvents.length > 2 && (
                      <p className="hidden sm:block text-[9px] text-slate-400 px-1">
                        +{dayEvents.length - 2} {tr.more}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-5">
          {/* Selected Date */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
            <div className="flex justify-between items-start mb-5">
              <div>
                <h3 className="font-bold text-slate-900">{tr.selectedDay}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  {tr.dailySchedule}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openNewEvent();
                }}
                className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100"
              >
                <Plus size={17} />
              </button>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 mb-5">
              <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">
                {formatDate(selectedDate, { weekday: "long" })}
              </p>
              <h2 className="text-2xl font-bold text-slate-900 mt-1">
                {formatDate(selectedDate, { month: "long", day: "numeric" })}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {new Date(`${selectedDate}T00:00:00`).getFullYear()}
              </p>
            </div>

            <div className="space-y-3">
              {selectedEvents.length === 0 ? (
                <div className="text-center py-7">
                  <CalendarDays
                    size={28}
                    className="mx-auto text-slate-300 mb-2"
                  />
                  <p className="text-sm font-semibold text-slate-600">
                    {tr.noEvents}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{tr.freeTime}</p>
                </div>
              ) : (
                selectedEvents.map((event) => (
                  <div
                    key={event.id}
                    className="border border-slate-100 rounded-xl p-3 hover:border-blue-100 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-1 self-stretch rounded-full ${
                          categoryStyles[event.category]?.dot ||
                          categoryStyles.Other.dot
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-800">
                          {event.title}
                        </p>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-2">
                          <Clock3 size={13} />
                          {event.time}
                        </div>
                        {event.location && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1.5">
                            <MapPin size={13} />
                            <span className="truncate">{event.location}</span>
                          </div>
                        )}
                        <span
                          className={`inline-flex mt-3 px-2 py-1 rounded-md text-[10px] font-semibold ${
                            categoryStyles[event.category]?.badge ||
                            categoryStyles.Other.badge
                          }`}
                        >
                          {categoryLabel(event.category)}
                        </span>
                      </div>

                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenu(
                              activeMenu === event.id ? null : event.id,
                            );
                          }}
                          className={`p-1.5 rounded-lg ${
                            activeMenu === event.id
                              ? "bg-blue-50 text-blue-600"
                              : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                          }`}
                          title={tr.eventActions}
                        >
                          <MoreHorizontal size={18} />
                        </button>

                        <AnimatePresence>
                          {activeMenu === event.id && (
                            <motion.div
                              initial={{ opacity: 0, y: 6, scale: 0.97 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.97 }}
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 top-9 z-30 w-44 bg-white border border-slate-100 rounded-xl shadow-xl shadow-slate-900/10 p-1.5"
                            >
                              {eventActions.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <button
                                    key={item.label}
                                    onClick={() => item.action(event)}
                                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium ${
                                      item.danger
                                        ? "text-rose-600 hover:bg-rose-50"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                                    }`}
                                  >
                                    <Icon size={15} />
                                    {item.label}
                                  </button>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-slate-900">
                  {tr.upcomingEvents}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{tr.whatsNext}</p>
              </div>
              <CalendarCheck size={19} className="text-blue-500" />
            </div>

            <div className="space-y-4">
              {upcomingEvents.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-5">
                  {tr.noUpcoming}
                </p>
              ) : (
                upcomingEvents.map((event) => (
                  <button
                    key={event.id}
                    onClick={() => navigateToEvent(event)}
                    className="w-full flex items-start gap-3 text-left group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-slate-50 flex flex-col items-center justify-center shrink-0 group-hover:bg-blue-50">
                      <span className="text-[9px] uppercase font-semibold text-slate-400">
                        {formatDate(event.date, { month: "short" })}
                      </span>
                      <span className="text-sm font-bold text-slate-800">
                        {new Date(`${event.date}T00:00:00`).getDate()}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-800 truncate group-hover:text-blue-600">
                        {event.title}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1">
                        {event.time} · {categoryLabel(event.category)}
                      </p>
                    </div>
                    <ChevronRight size={15} className="text-slate-300 mt-1" />
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Legend */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-4">
              {tr.categories}
            </h3>
            <div className="space-y-3">
              {Object.entries(categoryStyles).map(([category, style]) => (
                <div
                  key={category}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
                    <span className="text-xs text-slate-600">
                      {categoryLabel(category)}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">
                    {
                      events.filter((event) => event.category === category)
                        .length
                    }
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Create / Edit Event Modal */}
      <AnimatePresence>
        {showModal && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {modalMode === "edit" ? tr.editEvent : tr.newEvent}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {modalMode === "edit" ? tr.updateDetails : tr.addEvent}
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={saveEvent} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    {tr.eventTitle} *
                  </label>
                  <input
                    required
                    value={newEvent.title}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, title: e.target.value })
                    }
                    placeholder={tr.titlePlaceholder}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                      {tr.date} *
                    </label>
                    <input
                      type="date"
                      required
                      value={newEvent.date}
                      onChange={(e) =>
                        setNewEvent({ ...newEvent, date: e.target.value })
                      }
                      className="w-full px-3 py-3 border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                      {tr.time}
                    </label>
                    <input
                      type="time"
                      value={newEvent.time}
                      onChange={(e) =>
                        setNewEvent({ ...newEvent, time: e.target.value })
                      }
                      className="w-full px-3 py-3 border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    {tr.category}
                  </label>
                  <select
                    value={newEvent.category}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, category: e.target.value })
                    }
                    className="w-full px-3 py-3 border border-slate-200 rounded-xl text-sm"
                  >
                    <option value="Meeting">{tr.meeting}</option>
                    <option value="Call">{tr.call}</option>
                    <option value="Team">{tr.team}</option>
                    <option value="Other">{tr.other}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    {tr.location}
                  </label>
                  <input
                    value={newEvent.location}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, location: e.target.value })
                    }
                    placeholder={tr.locationPlaceholder}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    {tr.eventDescription}
                  </label>
                  <textarea
                    rows="2"
                    value={newEvent.description}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, description: e.target.value })
                    }
                    placeholder={tr.descriptionPlaceholder}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm resize-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    {tr.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-lg shadow-blue-600/20"
                  >
                    {modalMode === "edit" ? tr.saveChanges : tr.saveEvent}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View Event Modal */}
      <AnimatePresence>
        {showViewModal && selectedEvent && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowViewModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div>
                  <p className="text-xs font-semibold text-blue-600 mb-1">
                    {tr.eventDetails}
                  </p>
                  <h2 className="text-lg font-bold text-slate-900">
                    {tr.eventOverview}
                  </h2>
                </div>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <span
                    className={`inline-flex px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                      categoryStyles[selectedEvent.category]?.badge ||
                      categoryStyles.Other.badge
                    }`}
                  >
                    {categoryLabel(selectedEvent.category)}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-3">
                    {selectedEvent.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                    {selectedEvent.description || tr.noDescription}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-4">
                    <CalendarDays size={18} className="text-blue-600" />
                    <div>
                      <p className="text-xs text-slate-400">{tr.date}</p>
                      <p className="text-sm font-semibold text-slate-700 mt-1">
                        {formatDate(selectedEvent.date, {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-4">
                    <Clock3 size={18} className="text-violet-600" />
                    <div>
                      <p className="text-xs text-slate-400">{tr.time}</p>
                      <p className="text-sm font-semibold text-slate-700 mt-1">
                        {selectedEvent.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-4">
                    <MapPin size={18} className="text-emerald-600" />
                    <div>
                      <p className="text-xs text-slate-400">{tr.location}</p>
                      <p className="text-sm font-semibold text-slate-700 mt-1">
                        {selectedEvent.location || tr.notSpecified}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    onClick={() => setShowViewModal(false)}
                    className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    {tr.close}
                  </button>
                  <button
                    onClick={() => {
                      setShowViewModal(false);
                      openEditModal(selectedEvent);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold"
                  >
                    <Pencil size={15} />
                    {tr.editEvent}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {showDeleteModal && (
          <div
            className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowDeleteModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
                <AlertTriangle size={25} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                {tr.deleteQuestion}
              </h3>
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                {tr.deleteWarning}
              </p>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  {tr.cancel}
                </button>
                <button
                  onClick={deleteEvent}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold shadow-lg shadow-rose-600/20"
                >
                  {tr.confirmDelete}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Calendar;
