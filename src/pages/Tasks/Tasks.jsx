import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  CheckCircle2,
  Clock3,
  CircleDashed,
  CalendarDays,
  MoreHorizontal,
  Flag,
  ListTodo,
  X,
  Check,
  Trash2,
  Eye,
  Pencil,
  Copy,
  Download,
  AlertTriangle,
} from "lucide-react";
import { useToast } from "../../components/common/ToastProvider";
import { useTranslation } from "react-i18next";

const initialTasks = [
  {
    id: 1,
    title: "Follow up with Sarah Johnson",
    description: "Discuss the enterprise pricing proposal.",
    dueDate: "2026-12-22",
    priority: "High",
    status: "In Progress",
    assignee: "Alex Morgan",
    color: "blue",
  },
  {
    id: 2,
    title: "Prepare Q1 sales presentation",
    description: "Create slides for the upcoming sales meeting.",
    dueDate: "2026-12-23",
    priority: "Medium",
    status: "Pending",
    assignee: "Emily Davis",
    color: "violet",
  },
  {
    id: 3,
    title: "Review Acme Corp contract",
    description: "Check final terms and approval requirements.",
    dueDate: "2026-12-24",
    priority: "High",
    status: "In Progress",
    assignee: "Alex Morgan",
    color: "blue",
  },
  {
    id: 4,
    title: "Send onboarding documents",
    description: "Share welcome package with the new client.",
    dueDate: "2026-12-25",
    priority: "Low",
    status: "Pending",
    assignee: "Sophia Lee",
    color: "pink",
  },
  {
    id: 5,
    title: "Update customer database",
    description: "Verify and update recent customer records.",
    dueDate: "2026-12-21",
    priority: "Medium",
    status: "Completed",
    assignee: "James Wilson",
    color: "emerald",
  },
  {
    id: 6,
    title: "Schedule product demo",
    description: "Coordinate a product demonstration with the prospect.",
    dueDate: "2026-12-26",
    priority: "High",
    status: "Pending",
    assignee: "Emily Davis",
    color: "violet",
  },
];

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  "In Progress": "bg-blue-50 text-blue-700 border-blue-100",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-100",
};

const priorityStyles = {
  High: "text-rose-600 bg-rose-50",
  Medium: "text-amber-600 bg-amber-50",
  Low: "text-slate-500 bg-slate-100",
};

const emptyTask = {
  title: "",
  description: "",
  dueDate: "",
  priority: "Medium",
  assignee: "Alex Morgan",
};

const translations = {
  de: {
    workspace: "Arbeitsbereich",
    pageTitle: "Aufgaben & Aktivitäten",
    pageDescription:
      "Organisieren Sie Ihre Arbeit und behalten Sie alle Aufgaben im Blick.",
    export: "Exportieren",
    createTask: "Aufgabe erstellen",
    totalTasks: "Aufgaben insgesamt",
    allAssignedTasks: "Alle zugewiesenen Aufgaben",
    inProgress: "In Bearbeitung",
    currentlyWorking: "Derzeit in Bearbeitung",
    pending: "Ausstehend",
    waitingToStart: "Noch nicht begonnen",
    completed: "Abgeschlossen",
    successfullyFinished: "Erfolgreich erledigt",
    taskCompletion: "Aufgabenfortschritt",
    teamProgress: "Gesamtfortschritt des Teams",
    allTasks: "Alle Aufgaben",
    manageActivities:
      "Verwalten und verfolgen Sie die Aktivitäten Ihres Teams.",
    searchTasks: "Aufgaben suchen...",
    allStatuses: "Alle Status",
    task: "Aufgabe",
    assignee: "Zugewiesen an",
    dueDate: "Fälligkeitsdatum",
    priority: "Priorität",
    status: "Status",
    actions: "Aktionen",
    high: "Hoch",
    medium: "Mittel",
    low: "Niedrig",
    markIncomplete: "Als offen markieren",
    markComplete: "Als erledigt markieren",
    noTasks: "Keine Aufgaben gefunden",
    changeSearch: "Ändern Sie Ihre Suche oder Filter.",
    showing: "Zeige",
    of: "von",
    tasks: "Aufgaben",
    demoWorkspace: "Demo-Arbeitsbereich",
    viewDetails: "Details anzeigen",
    editTask: "Aufgabe bearbeiten",
    duplicate: "Duplizieren",
    deleteTask: "Aufgabe löschen",
    createNewTask: "Neue Aufgabe erstellen",
    updateTaskDetails: "Aktualisieren Sie die Aufgabendetails.",
    addActivity: "Fügen Sie eine neue Aktivität zu Ihrem Arbeitsbereich hinzu.",
    taskTitle: "Aufgabentitel",
    titlePlaceholder: "z. B. Neuen Interessenten kontaktieren",
    description: "Beschreibung",
    descriptionPlaceholder: "Aufgabendetails hinzufügen...",
    assignTo: "Mitarbeiter zuweisen",
    cancel: "Abbrechen",
    saveChanges: "Änderungen speichern",
    taskDetails: "AUFGABENDETAILS",
    taskOverview: "Aufgabenübersicht",
    noDescription: "Keine Beschreibung vorhanden.",
    assignedTo: "Zugewiesen an",
    close: "Schließen",
    deleteQuestion: "Diese Aufgabe löschen?",
    deleteWarning:
      "Diese Aufgabe wird aus Ihrem Arbeitsbereich entfernt. Diese Aktion kann nicht rückgängig gemacht werden.",
    noDate: "Kein Datum",
    taskUpdated: "Aufgabe aktualisiert",
    taskCreated: "Aufgabe erstellt",
    taskDuplicated: "Aufgabe dupliziert",
    taskDeleted: "Aufgabe gelöscht",
    exportComplete: "Export abgeschlossen",
    enterTitle: "Bitte geben Sie einen Aufgabentitel ein.",
    updatedSuccessfully: "Die Aufgabendetails wurden erfolgreich aktualisiert.",
    createdSuccessfully: "Ihre neue Aufgabe wurde erfolgreich erstellt.",
    copyCreated: "Eine Kopie dieser Aufgabe wurde erstellt.",
    noTasksExport: "Es sind keine Aufgaben zum Exportieren vorhanden.",
    reportDownloaded: "Ihr Aufgabenbericht wurde heruntergeladen.",
    taskMarked: "wurde markiert als",
    title: "Titel",
    descriptionCsv: "Beschreibung",
    assigneeCsv: "Zugewiesen an",
    dueDateCsv: "Fälligkeitsdatum",
    priorityCsv: "Priorität",
    statusCsv: "Status",
    copySuffix: "(Kopie)",
  },
  en: {
    workspace: "Workspace",
    pageTitle: "Tasks & Activities",
    pageDescription: "Organize your work and keep everything moving forward.",
    export: "Export",
    createTask: "Create Task",
    totalTasks: "Total Tasks",
    allAssignedTasks: "All assigned tasks",
    inProgress: "In Progress",
    currentlyWorking: "Currently working on",
    pending: "Pending",
    waitingToStart: "Waiting to be started",
    completed: "Completed",
    successfullyFinished: "Successfully finished",
    taskCompletion: "Task completion",
    teamProgress: "Overall team task progress",
    allTasks: "All Tasks",
    manageActivities: "Manage and track your team's activities.",
    searchTasks: "Search tasks...",
    allStatuses: "All statuses",
    task: "Task",
    assignee: "Assignee",
    dueDate: "Due Date",
    priority: "Priority",
    status: "Status",
    actions: "Actions",
    high: "High",
    medium: "Medium",
    low: "Low",
    markIncomplete: "Mark incomplete",
    markComplete: "Mark complete",
    noTasks: "No tasks found",
    changeSearch: "Try changing your search or filters.",
    showing: "Showing",
    of: "of",
    tasks: "tasks",
    demoWorkspace: "Demo workspace",
    viewDetails: "View Details",
    editTask: "Edit Task",
    duplicate: "Duplicate",
    deleteTask: "Delete Task",
    createNewTask: "Create New Task",
    updateTaskDetails: "Update the task details below.",
    addActivity: "Add a new activity to your workspace.",
    taskTitle: "Task title",
    titlePlaceholder: "e.g. Contact new prospect",
    description: "Description",
    descriptionPlaceholder: "Add task details...",
    assignTo: "Assign to",
    cancel: "Cancel",
    saveChanges: "Save Changes",
    taskDetails: "TASK DETAILS",
    taskOverview: "Task Overview",
    noDescription: "No description provided.",
    assignedTo: "Assigned To",
    close: "Close",
    deleteQuestion: "Delete this task?",
    deleteWarning:
      "This task will be removed from your workspace. This action cannot be undone.",
    noDate: "No date",
    taskUpdated: "Task Updated",
    taskCreated: "Task Created",
    taskDuplicated: "Task Duplicated",
    taskDeleted: "Task Deleted",
    exportComplete: "Export Complete",
    enterTitle: "Please enter a task title.",
    updatedSuccessfully: "Task details have been updated successfully.",
    createdSuccessfully: "Your new task has been created successfully.",
    copyCreated: "A copy of this task has been created.",
    noTasksExport: "There are no tasks available to export.",
    reportDownloaded: "Your task report has been downloaded.",
    taskMarked: "marked as",
    title: "Title",
    descriptionCsv: "Description",
    assigneeCsv: "Assignee",
    dueDateCsv: "Due Date",
    priorityCsv: "Priority",
    statusCsv: "Status",
    copySuffix: "(Copy)",
  },
};

function Tasks() {
  const { success, error } = useToast();
  const { i18n } = useTranslation();
  const isGerman = i18n.language.startsWith("de");
  const tr = isGerman ? translations.de : translations.en;

  const statusLabel = (status) => {
    const labels = {
      Pending: tr.pending,
      "In Progress": tr.inProgress,
      Completed: tr.completed,
    };
    return labels[status] || status;
  };

  const priorityLabel = (priority) => {
    const labels = {
      High: tr.high,
      Medium: tr.medium,
      Low: tr.low,
    };
    return labels[priority] || priority;
  };

  const formatDate = (date) => {
    if (!date) return tr.noDate;

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      isGerman ? "de-DE" : "en-US",
      {
        month: "short",
        day: "numeric",
        year: "numeric",
      },
    );
  };

  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedTask, setSelectedTask] = useState(null);

  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [activeMenu, setActiveMenu] = useState(null);
  const [newTask, setNewTask] = useState(emptyTask);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      pending: tasks.filter((task) => task.status === "Pending").length,
      progress: tasks.filter((task) => task.status === "In Progress").length,
      completed: tasks.filter((task) => task.status === "Completed").length,
    }),
    [tasks],
  );

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.assignee.toLowerCase().includes(search.toLowerCase());

      const matchesFilter = filter === "All" || task.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const openCreateModal = () => {
    setModalMode("create");
    setSelectedTask(null);
    setNewTask(emptyTask);
    setShowModal(true);
  };

  const openEditModal = (task) => {
    setSelectedTask(task);
    setNewTask({
      title: task.title,
      description: task.description || "",
      dueDate: task.dueDate || "",
      priority: task.priority,
      assignee: task.assignee,
    });
    setModalMode("edit");
    setShowModal(true);
    setActiveMenu(null);
  };

  const openViewModal = (task) => {
    setSelectedTask(task);
    setShowViewModal(true);
    setActiveMenu(null);
  };

  const updateStatus = (id, status) => {
    const task = tasks.find((item) => item.id === id);

    if (!task || task.status === status) return;

    setTasks((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );

    success(`"${task.title}" ${tr.taskMarked} ${statusLabel(status)}.`, {
      title: tr.taskUpdated,
    });
  };

  const addTask = (e) => {
    e.preventDefault();

    if (!newTask.title.trim()) {
      error(tr.enterTitle);
      return;
    }

    if (modalMode === "edit" && selectedTask) {
      setTasks((current) =>
        current.map((task) =>
          task.id === selectedTask.id
            ? { ...task, ...newTask, title: newTask.title.trim() }
            : task,
        ),
      );

      success(tr.updatedSuccessfully, {
        title: tr.taskUpdated,
      });
    } else {
      setTasks((current) => [
        {
          ...newTask,
          title: newTask.title.trim(),
          id: Date.now(),
          status: "Pending",
          color: "blue",
        },
        ...current,
      ]);

      success(tr.createdSuccessfully, {
        title: tr.taskCreated,
      });
    }

    setNewTask(emptyTask);
    setShowModal(false);
    setSelectedTask(null);
  };

  const duplicateTask = (task) => {
    const duplicated = {
      ...task,
      id: Date.now(),
      title: `${task.title} ${tr.copySuffix}`,
      status: "Pending",
    };

    setTasks((current) => [duplicated, ...current]);
    setActiveMenu(null);

    success(tr.copyCreated, {
      title: tr.taskDuplicated,
    });
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
    setActiveMenu(null);
  };

  const deleteTask = () => {
    const task = tasks.find((item) => item.id === deleteId);

    setTasks((current) => current.filter((item) => item.id !== deleteId));

    if (selectedTask?.id === deleteId) {
      setSelectedTask(null);
      setShowViewModal(false);
    }

    setShowDeleteModal(false);
    setDeleteId(null);

    success(
      `"${task?.title || tr.task}" ${isGerman ? "wurde gelöscht." : "has been deleted."}`,
      {
        title: tr.taskDeleted,
      },
    );
  };

  const exportTasks = () => {
    if (!filteredTasks.length) {
      error(tr.noTasksExport);
      return;
    }

    const headers = [
      tr.title,
      tr.descriptionCsv,
      tr.assigneeCsv,
      tr.dueDateCsv,
      tr.priorityCsv,
      tr.statusCsv,
    ];

    const rows = filteredTasks.map((task) => [
      task.title,
      task.description,
      task.assignee,
      task.dueDate,
      priorityLabel(task.priority),
      statusLabel(task.status),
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
    link.download = "nexora-tasks.csv";
    link.click();

    URL.revokeObjectURL(url);

    success(tr.reportDownloaded, {
      title: tr.exportComplete,
    });
  };

  const statCards = [
    {
      title: tr.totalTasks,
      value: stats.total,
      icon: ListTodo,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      subtitle: tr.allAssignedTasks,
    },
    {
      title: tr.inProgress,
      value: stats.progress,
      icon: Clock3,
      iconBg: "bg-violet-50",
      iconColor: "text-violet-600",
      subtitle: tr.currentlyWorking,
    },
    {
      title: tr.pending,
      value: stats.pending,
      icon: CircleDashed,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      subtitle: tr.waitingToStart,
    },
    {
      title: tr.completed,
      value: stats.completed,
      icon: CheckCircle2,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      subtitle: tr.successfullyFinished,
    },
  ];

  const menuItems = [
    {
      label: tr.viewDetails,
      icon: Eye,
      action: (task) => openViewModal(task),
    },
    {
      label: tr.editTask,
      icon: Pencil,
      action: (task) => openEditModal(task),
    },
    {
      label: tr.duplicate,
      icon: Copy,
      action: (task) => duplicateTask(task),
    },
    {
      label: tr.deleteTask,
      icon: Trash2,
      danger: true,
      action: (task) => confirmDelete(task.id),
    },
  ];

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
            <span className="text-blue-600">{tr.tasks}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {tr.pageTitle}
          </h1>

          <p className="text-sm text-slate-500 mt-1.5">{tr.pageDescription}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              exportTasks();
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-sm font-semibold"
          >
            <Download size={17} />
            {tr.export}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              openCreateModal();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/20"
          >
            <Plus size={18} />
            {tr.createTask}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;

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
                  <h3 className="text-3xl font-bold text-slate-900 mt-3">
                    {stat.value}
                  </h3>
                </div>

                <div
                  className={`w-11 h-11 rounded-xl ${stat.iconBg} ${stat.iconColor} flex items-center justify-center`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-4">{stat.subtitle}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Task Completion */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-bold text-slate-900">{tr.taskCompletion}</h2>
            <p className="text-xs text-slate-400 mt-1">{tr.teamProgress}</p>
          </div>

          <span className="text-2xl font-bold text-blue-600">
            {stats.total
              ? Math.round((stats.completed / stats.total) * 100)
              : 0}
            %
          </span>
        </div>

        <div className="h-3 rounded-full bg-slate-100 overflow-hidden flex">
          {stats.total > 0 && (
            <>
              <div
                className="bg-emerald-500 transition-all"
                style={{
                  width: `${(stats.completed / stats.total) * 100}%`,
                }}
              />
              <div
                className="bg-blue-500 transition-all"
                style={{
                  width: `${(stats.progress / stats.total) * 100}%`,
                }}
              />
              <div
                className="bg-amber-400 transition-all"
                style={{
                  width: `${(stats.pending / stats.total) * 100}%`,
                }}
              />
            </>
          )}
        </div>

        <div className="flex flex-wrap gap-5 mt-4">
          {[
            [tr.completed, "bg-emerald-500"],
            [tr.inProgress, "bg-blue-500"],
            [tr.pending, "bg-amber-400"],
          ].map(([label, color]) => (
            <div key={label} className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${color}`} />
              <span className="text-xs text-slate-500">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tasks Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {tr.allTasks}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {tr.manageActivities}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  placeholder={tr.searchTasks}
                  className="w-full sm:w-56 pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-blue-400"
                />
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600 focus:border-blue-400"
              >
                <option value="All">{tr.allStatuses}</option>
                <option value="Pending">{tr.pending}</option>
                <option value="In Progress">{tr.inProgress}</option>
                <option value="Completed">{tr.completed}</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead>
              <tr className="bg-slate-50/80 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-6 py-4 font-semibold">{tr.task}</th>
                <th className="px-6 py-4 font-semibold">{tr.assignee}</th>
                <th className="px-6 py-4 font-semibold">{tr.dueDate}</th>
                <th className="px-6 py-4 font-semibold">{tr.priority}</th>
                <th className="px-6 py-4 font-semibold">{tr.status}</th>
                <th className="px-6 py-4 font-semibold text-right">
                  {tr.actions}
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredTasks.map((task) => (
                <tr
                  key={task.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() =>
                          updateStatus(
                            task.id,
                            task.status === "Completed"
                              ? "Pending"
                              : "Completed",
                          )
                        }
                        title={
                          task.status === "Completed"
                            ? tr.markIncomplete
                            : tr.markComplete
                        }
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                          task.status === "Completed"
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : "border-slate-300 hover:border-blue-500"
                        }`}
                      >
                        {task.status === "Completed" && <Check size={13} />}
                      </button>

                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            task.status === "Completed"
                              ? "text-slate-400 line-through"
                              : "text-slate-800"
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          {task.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold">
                        {task.assignee
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <span className="text-xs font-medium text-slate-600">
                        {task.assignee}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <CalendarDays size={14} className="text-slate-400" />
                      {formatDate(task.dueDate)}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${priorityStyles[task.priority]}`}
                    >
                      <Flag size={12} />
                      {priorityLabel(task.priority)}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <select
                      value={task.status}
                      onChange={(e) => updateStatus(task.id, e.target.value)}
                      className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${statusStyles[task.status]}`}
                    >
                      <option value="Pending">{tr.pending}</option>
                      <option value="In Progress">{tr.inProgress}</option>
                      <option value="Completed">{tr.completed}</option>
                    </select>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenu(
                            activeMenu === task.id ? null : task.id,
                          );
                        }}
                        className={`p-2 rounded-lg transition-colors ${
                          activeMenu === task.id
                            ? "bg-blue-50 text-blue-600"
                            : "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                        }`}
                        title={tr.actions}
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      <AnimatePresence>
                        {activeMenu === task.id && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.97 }}
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-0 top-11 z-30 w-48 bg-white border border-slate-100 rounded-xl shadow-xl shadow-slate-900/10 p-1.5 text-left"
                          >
                            {menuItems.map((item) => {
                              const Icon = item.icon;

                              return (
                                <button
                                  key={item.label}
                                  onClick={() => item.action(task)}
                                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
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
                  </td>
                </tr>
              ))}

              {filteredTasks.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-14 text-center">
                    <div className="flex flex-col items-center">
                      <ListTodo size={30} className="text-slate-300 mb-3" />
                      <p className="text-sm font-semibold text-slate-600">
                        {tr.noTasks}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {tr.changeSearch}
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-slate-100 flex justify-between items-center">
          <p className="text-xs text-slate-400">
            {tr.showing} {filteredTasks.length} {tr.of} {tasks.length}{" "}
            {tr.tasks}
          </p>
          <span className="text-xs text-slate-400">{tr.demoWorkspace}</span>
        </div>
      </div>

      {/* Create / Edit Task Modal */}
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
              <div className="flex justify-between items-center p-6 border-b border-slate-100">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {modalMode === "edit" ? tr.editTask : tr.createNewTask}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {modalMode === "edit"
                      ? tr.updateTaskDetails
                      : tr.addActivity}
                  </p>
                </div>

                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={addTask} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    {tr.taskTitle} *
                  </label>
                  <input
                    required
                    value={newTask.title}
                    onChange={(e) =>
                      setNewTask({
                        ...newTask,
                        title: e.target.value,
                      })
                    }
                    placeholder={tr.titlePlaceholder}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    {tr.description}
                  </label>
                  <textarea
                    rows="3"
                    value={newTask.description}
                    onChange={(e) =>
                      setNewTask({
                        ...newTask,
                        description: e.target.value,
                      })
                    }
                    placeholder={tr.descriptionPlaceholder}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm resize-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                      {tr.dueDate}
                    </label>
                    <input
                      type="date"
                      value={newTask.dueDate}
                      onChange={(e) =>
                        setNewTask({
                          ...newTask,
                          dueDate: e.target.value,
                        })
                      }
                      className="w-full px-3 py-3 border border-slate-200 rounded-xl text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                      {tr.priority}
                    </label>
                    <select
                      value={newTask.priority}
                      onChange={(e) =>
                        setNewTask({
                          ...newTask,
                          priority: e.target.value,
                        })
                      }
                      className="w-full px-3 py-3 border border-slate-200 rounded-xl text-sm"
                    >
                      <option value="Low">{tr.low}</option>
                      <option value="Medium">{tr.medium}</option>
                      <option value="High">{tr.high}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    {tr.assignTo}
                  </label>
                  <select
                    value={newTask.assignee}
                    onChange={(e) =>
                      setNewTask({
                        ...newTask,
                        assignee: e.target.value,
                      })
                    }
                    className="w-full px-3 py-3 border border-slate-200 rounded-xl text-sm"
                  >
                    <option>Alex Morgan</option>
                    <option>Emily Davis</option>
                    <option>Sophia Lee</option>
                    <option>James Wilson</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-3">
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
                    {modalMode === "edit" ? tr.saveChanges : tr.createTask}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View Task Modal */}
      <AnimatePresence>
        {showViewModal && selectedTask && (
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
                    {tr.taskDetails}
                  </p>
                  <h2 className="text-lg font-bold text-slate-900">
                    {tr.taskOverview}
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
                  <h3 className="text-base font-bold text-slate-900">
                    {selectedTask.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                    {selectedTask.description || tr.noDescription}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-xs text-slate-400 mb-2">{tr.status}</p>
                    <span
                      className={`inline-flex px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${statusStyles[selectedTask.status]}`}
                    >
                      {statusLabel(selectedTask.status)}
                    </span>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-xs text-slate-400 mb-2">{tr.priority}</p>
                    <span
                      className={`inline-flex px-2.5 py-1.5 rounded-lg text-xs font-semibold ${priorityStyles[selectedTask.priority]}`}
                    >
                      {priorityLabel(selectedTask.priority)}
                    </span>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-xs text-slate-400 mb-2">{tr.dueDate}</p>
                    <p className="text-sm font-semibold text-slate-700">
                      {formatDate(selectedTask.dueDate)}
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-xs text-slate-400 mb-2">
                      {tr.assignedTo}
                    </p>
                    <p className="text-sm font-semibold text-slate-700">
                      {selectedTask.assignee}
                    </p>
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
                      openEditModal(selectedTask);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold"
                  >
                    <Pencil size={15} />
                    {tr.editTask}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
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
                  onClick={deleteTask}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold shadow-lg shadow-rose-600/20"
                >
                  {tr.deleteTask}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Tasks;
