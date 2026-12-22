import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  Mail,
  MoreHorizontal,
  X,
  Trash2,
  BriefcaseBusiness,
  Eye,
  Pencil,
  Copy,
  AlertTriangle,
  Download,
  CheckCircle2,
  Building2,
} from "lucide-react";
import { useToast } from "../../components/common/ToastProvider";

const initialMembers = [
  {
    id: 1,
    name: "Alex Morgan",
    email: "alex@nexora.com",
    role: "Admin",
    department: "Management",
    status: "Active",
    initials: "AM",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    name: "Emily Davis",
    email: "emily@nexora.com",
    role: "Sales Manager",
    department: "Sales",
    status: "Active",
    initials: "ED",
    color: "bg-violet-100 text-violet-700",
  },
  {
    id: 3,
    name: "James Wilson",
    email: "james@nexora.com",
    role: "Sales Executive",
    department: "Sales",
    status: "Active",
    initials: "JW",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    id: 4,
    name: "Sophia Lee",
    email: "sophia@nexora.com",
    role: "Marketing Manager",
    department: "Marketing",
    status: "Active",
    initials: "SL",
    color: "bg-pink-100 text-pink-700",
  },
  {
    id: 5,
    name: "Daniel Brown",
    email: "daniel@nexora.com",
    role: "Sales Executive",
    department: "Sales",
    status: "Inactive",
    initials: "DB",
    color: "bg-amber-100 text-amber-700",
  },
  {
    id: 6,
    name: "Olivia Taylor",
    email: "olivia@nexora.com",
    role: "Support Specialist",
    department: "Support",
    status: "Active",
    initials: "OT",
    color: "bg-cyan-100 text-cyan-700",
  },
];

const avatarColors = [
  "bg-blue-100 text-blue-700",
  "bg-violet-100 text-violet-700",
  "bg-emerald-100 text-emerald-700",
  "bg-pink-100 text-pink-700",
  "bg-amber-100 text-amber-700",
  "bg-cyan-100 text-cyan-700",
];

const emptyMember = {
  name: "",
  email: "",
  role: "Sales Executive",
  department: "Sales",
};

const roles = [
  "Admin",
  "Sales Manager",
  "Sales Executive",
  "Marketing Manager",
  "Support Specialist",
];

const departments = [
  "Management",
  "Sales",
  "Marketing",
  "Support",
  "Operations",
];

function Team() {
  const { success, error } = useToast();

  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [newMember, setNewMember] = useState(emptyMember);
  const [selectedMember, setSelectedMember] = useState(null);

  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const stats = useMemo(
    () => ({
      total: members.length,
      active: members.filter((m) => m.status === "Active").length,
      inactive: members.filter((m) => m.status === "Inactive").length,
      admins: members.filter((m) => m.role === "Admin").length,
    }),
    [members],
  );

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const term = search.toLowerCase();

      const matchesSearch =
        member.name.toLowerCase().includes(term) ||
        member.email.toLowerCase().includes(term) ||
        member.department.toLowerCase().includes(term);

      const matchesRole = roleFilter === "All" || member.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || member.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [members, search, roleFilter, statusFilter]);

  const getInitials = (name) =>
    name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const openCreateModal = () => {
    setModalMode("create");
    setSelectedMember(null);
    setNewMember(emptyMember);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (member) => {
    setSelectedMember(member);
    setNewMember({
      name: member.name,
      email: member.email,
      role: member.role,
      department: member.department,
    });
    setModalMode("edit");
    setShowModal(true);
    setActiveMenu(null);
  };

  const openViewModal = (member) => {
    setSelectedMember(member);
    setShowViewModal(true);
    setActiveMenu(null);
  };

  const closeFormModal = () => {
    setShowModal(false);
    setSelectedMember(null);
    setNewMember(emptyMember);
  };

  const saveMember = (e) => {
    e.preventDefault();

    if (!newMember.name.trim() || !newMember.email.trim()) {
      error("Please complete the required fields.");
      return;
    }

    const cleaned = {
      ...newMember,
      name: newMember.name.trim(),
      email: newMember.email.trim().toLowerCase(),
    };

    const emailExists = members.some(
      (member) =>
        member.email.toLowerCase() === cleaned.email &&
        member.id !== selectedMember?.id,
    );

    if (emailExists) {
      error("A team member with this email already exists.");
      return;
    }

    if (modalMode === "edit" && selectedMember) {
      setMembers((current) =>
        current.map((member) =>
          member.id === selectedMember.id
            ? {
                ...member,
                ...cleaned,
                initials: getInitials(cleaned.name),
              }
            : member,
        ),
      );

      success("Team member details have been updated.", {
        title: "Member Updated",
      });
    } else {
      setMembers((current) => [
        ...current,
        {
          ...cleaned,
          id: Date.now(),
          status: "Active",
          initials: getInitials(cleaned.name),
          color: avatarColors[current.length % avatarColors.length],
        },
      ]);

      success("The new member has been added to your workspace.", {
        title: "Member Added",
      });
    }

    closeFormModal();
  };

  const toggleStatus = (member) => {
    const nextStatus = member.status === "Active" ? "Inactive" : "Active";

    setMembers((current) =>
      current.map((item) =>
        item.id === member.id ? { ...item, status: nextStatus } : item,
      ),
    );

    success(`${member.name} is now ${nextStatus.toLowerCase()}.`, {
      title: `Member ${nextStatus}`,
    });
    setActiveMenu(null);
  };

  const duplicateMember = (member) => {
    const duplicate = {
      ...member,
      id: Date.now(),
      name: `${member.name} (Copy)`,
      email: `copy.${member.email}`,
      initials: getInitials(`${member.name} Copy`),
      status: "Active",
      color: avatarColors[members.length % avatarColors.length],
    };

    setMembers((current) => [...current, duplicate]);
    setActiveMenu(null);

    success("A copy of this team member has been created.", {
      title: "Member Duplicated",
    });
  };

  const confirmDelete = (member) => {
    setDeleteId(member.id);
    setShowDeleteModal(true);
    setActiveMenu(null);
  };

  const deleteMember = () => {
    const member = members.find((item) => item.id === deleteId);

    setMembers((current) => current.filter((item) => item.id !== deleteId));

    if (selectedMember?.id === deleteId) {
      setSelectedMember(null);
      setShowViewModal(false);
    }

    setShowDeleteModal(false);
    setDeleteId(null);

    success(`${member?.name || "Member"} has been removed from the team.`, {
      title: "Member Removed",
    });
  };

  const exportMembers = () => {
    if (!filteredMembers.length) {
      error("There are no team members to export.");
      return;
    }

    const headers = ["Name", "Email", "Role", "Department", "Status"];

    const rows = filteredMembers.map((member) => [
      member.name,
      member.email,
      member.role,
      member.department,
      member.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nexora-team-members.csv";
    link.click();
    URL.revokeObjectURL(url);

    success("Your team directory has been exported.", {
      title: "Export Complete",
    });
  };

  const memberActions = [
    { label: "View Details", icon: Eye, action: openViewModal },
    { label: "Edit Member", icon: Pencil, action: openEditModal },
    { label: "Duplicate", icon: Copy, action: duplicateMember },
    {
      label: "Delete Member",
      icon: Trash2,
      danger: true,
      action: confirmDelete,
    },
  ];

  const statCards = [
    {
      title: "Total Members",
      value: stats.total,
      icon: Users,
      bg: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      title: "Active Members",
      value: stats.active,
      icon: UserCheck,
      bg: "bg-emerald-50",
      color: "text-emerald-600",
    },
    {
      title: "Inactive Members",
      value: stats.inactive,
      icon: UserX,
      bg: "bg-amber-50",
      color: "text-amber-600",
    },
    {
      title: "Administrators",
      value: stats.admins,
      icon: ShieldCheck,
      bg: "bg-violet-50",
      color: "text-violet-600",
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
            <span>Workspace</span>
            <span>/</span>
            <span className="text-blue-600">Team</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Team Members
          </h1>

          <p className="text-sm text-slate-500 mt-1.5">
            Manage your people, roles and workspace access.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              exportMembers();
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-sm font-semibold"
          >
            <Download size={17} />
            Export
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              openCreateModal();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/20"
          >
            <Plus size={18} />
            Invite Member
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
                  className={`w-11 h-11 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-4">Workspace overview</p>
            </motion.div>
          );
        })}
      </div>

      {/* Team Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 rounded-2xl p-6 sm:p-8 text-white">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold bg-white/15 border border-white/20 px-3 py-1.5 rounded-full">
              <Users size={14} />
              Your workspace
            </span>

            <h2 className="text-2xl font-bold mt-4">
              Great teams build great things.
            </h2>

            <p className="text-sm text-blue-100 mt-2 max-w-lg">
              Keep your team organized, assign responsibilities and manage
              access from one central place.
            </p>
          </div>

          <div className="flex items-center">
            <div className="flex -space-x-3">
              {members.slice(0, 5).map((member) => (
                <div
                  key={member.id}
                  className="w-10 h-10 rounded-full border-[3px] border-blue-600 bg-white text-blue-700 flex items-center justify-center text-xs font-bold"
                >
                  {member.initials}
                </div>
              ))}
            </div>

            <span className="ml-3 text-sm font-semibold">
              {members.length} members
            </span>
          </div>
        </div>

        <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full border-[35px] border-white/10" />
        <div className="absolute right-32 -bottom-28 w-64 h-64 rounded-full border-[35px] border-white/10" />
      </div>

      {/* Team Directory */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Team Directory
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                View and manage all workspace members.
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
                  placeholder="Search members..."
                  className="w-full sm:w-56 pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-blue-400"
                />
              </div>

              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600"
              >
                <option value="All">All roles</option>
                {roles.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600"
              >
                <option value="All">All statuses</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead>
              <tr className="bg-slate-50/80 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-6 py-4 font-semibold">Member</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Department</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredMembers.map((member) => (
                <tr
                  key={member.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${member.color}`}
                      >
                        {member.initials}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {member.name}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          {member.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className="text-xs font-medium text-slate-600">
                      {member.role}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <BriefcaseBusiness size={14} className="text-slate-400" />
                      {member.department}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                        member.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          member.status === "Active"
                            ? "bg-emerald-500"
                            : "bg-slate-400"
                        }`}
                      />
                      {member.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStatus(member);
                        }}
                        className="px-3 py-2 rounded-lg text-xs font-semibold text-blue-600 hover:bg-blue-50"
                      >
                        {member.status === "Active" ? "Deactivate" : "Activate"}
                      </button>

                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenu(
                              activeMenu === member.id ? null : member.id,
                            );
                          }}
                          className={`p-2 rounded-lg ${
                            activeMenu === member.id
                              ? "bg-blue-50 text-blue-600"
                              : "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                          }`}
                          title="Member actions"
                        >
                          <MoreHorizontal size={19} />
                        </button>

                        <AnimatePresence>
                          {activeMenu === member.id && (
                            <motion.div
                              initial={{ opacity: 0, y: 6, scale: 0.97 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.97 }}
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 top-10 z-30 w-48 bg-white border border-slate-100 rounded-xl shadow-xl shadow-slate-900/10 p-1.5"
                            >
                              {memberActions.map((item) => {
                                const Icon = item.icon;

                                return (
                                  <button
                                    key={item.label}
                                    onClick={() => item.action(member)}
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
                  </td>
                </tr>
              ))}

              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-14 text-center">
                    <Users size={30} className="mx-auto text-slate-300 mb-3" />
                    <p className="text-sm font-semibold text-slate-600">
                      No team members found
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-slate-100 flex justify-between items-center">
          <p className="text-xs text-slate-400">
            Showing {filteredMembers.length} of {members.length} members
          </p>
          <span className="text-xs text-slate-400">Demo workspace</span>
        </div>
      </div>

      {/* Create / Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeFormModal}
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
                    {modalMode === "edit"
                      ? "Edit Team Member"
                      : "Invite Team Member"}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {modalMode === "edit"
                      ? "Update member information and responsibilities."
                      : "Add a member to your workspace."}
                  </p>
                </div>

                <button
                  onClick={closeFormModal}
                  className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={saveMember} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    Full name *
                  </label>
                  <input
                    required
                    value={newMember.name}
                    onChange={(e) =>
                      setNewMember({ ...newMember, name: e.target.value })
                    }
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    Email address *
                  </label>
                  <input
                    required
                    type="email"
                    value={newMember.email}
                    onChange={(e) =>
                      setNewMember({ ...newMember, email: e.target.value })
                    }
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                      Role
                    </label>
                    <select
                      value={newMember.role}
                      onChange={(e) =>
                        setNewMember({ ...newMember, role: e.target.value })
                      }
                      className="w-full px-3 py-3 border border-slate-200 rounded-xl text-sm"
                    >
                      {roles.map((role) => (
                        <option key={role}>{role}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                      Department
                    </label>
                    <select
                      value={newMember.department}
                      onChange={(e) =>
                        setNewMember({
                          ...newMember,
                          department: e.target.value,
                        })
                      }
                      className="w-full px-3 py-3 border border-slate-200 rounded-xl text-sm"
                    >
                      {departments.map((department) => (
                        <option key={department}>{department}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={closeFormModal}
                    className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-lg shadow-blue-600/20"
                  >
                    {modalMode === "edit" ? "Save Changes" : "Add Member"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View Member Modal */}
      <AnimatePresence>
        {showViewModal && selectedMember && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowViewModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div>
                  <p className="text-xs font-semibold text-blue-600 mb-1">
                    TEAM DIRECTORY
                  </p>
                  <h2 className="text-lg font-bold text-slate-900">
                    Member Profile
                  </h2>
                </div>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center text-lg font-bold ${selectedMember.color}`}
                  >
                    {selectedMember.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-slate-900">
                      {selectedMember.name}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      {selectedMember.role}
                    </p>
                    <span
                      className={`inline-flex mt-2 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                        selectedMember.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {selectedMember.status}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mt-6">
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                    <Mail size={18} className="text-blue-600" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email address</p>
                      <p className="text-sm font-semibold text-slate-700 mt-1 break-all">
                        {selectedMember.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                    <Building2 size={18} className="text-violet-600" />
                    <div>
                      <p className="text-xs text-slate-400">Department</p>
                      <p className="text-sm font-semibold text-slate-700 mt-1">
                        {selectedMember.department}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                    <ShieldCheck size={18} className="text-emerald-600" />
                    <div>
                      <p className="text-xs text-slate-400">Workspace role</p>
                      <p className="text-sm font-semibold text-slate-700 mt-1">
                        {selectedMember.role}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={() => setShowViewModal(false)}
                    className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setShowViewModal(false);
                      openEditModal(selectedMember);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold"
                  >
                    <Pencil size={15} />
                    Edit Member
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
                Remove this member?
              </h3>

              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                This member will be removed from your team directory. This
                action cannot be undone.
              </p>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  onClick={deleteMember}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold shadow-lg shadow-rose-600/20"
                >
                  Remove Member
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Team;
