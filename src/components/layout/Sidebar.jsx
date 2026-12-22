import { NavLink } from "react-router-dom";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Users,
  UserRound,
  Target,
  BriefcaseBusiness,
  CheckSquare,
  CalendarDays,
  ChartNoAxesCombined,
  UsersRound,
  Settings,
  ChevronDown,
  Zap,
  Headphones,
  HelpCircle,
  Sparkles,
  X,
} from "lucide-react";

const Sidebar = ({ mobileOpen = false, onClose = () => {} }) => {
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const isGerman = i18n.language.startsWith("de");

  const mainNavigation = [
    { name: t("app.dashboard"), path: "/", icon: LayoutDashboard },
    { name: t("app.contacts"), path: "/contacts", icon: Users },
    { name: t("app.leads"), path: "/leads", icon: UserRound },
    { name: t("app.deals"), path: "/deals", icon: BriefcaseBusiness },
    { name: t("app.tasks"), path: "/tasks", icon: CheckSquare, count: "8" },
    { name: t("app.calendar"), path: "/calendar", icon: CalendarDays },
  ];

  const workspaceNavigation = [
    {
      name: isGerman ? "Berichte & Analysen" : "Reports & Analytics",
      path: "/reports",
      icon: ChartNoAxesCombined,
    },
    {
      name: isGerman ? "Teammitglieder" : "Team Members",
      path: "/team",
      icon: UsersRound,
    },
  ];

  const renderNavigation = (items) =>
    items.map((item) => {
      const Icon = item.icon;

      return (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === "/"}
          onClick={onClose}
          className={({ isActive }) =>
            `relative group flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 ${
              isActive
                ? "bg-blue-50 text-blue-700 shadow-sm shadow-blue-100/50"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div className="flex items-center gap-3">
                <Icon
                  size={18}
                  strokeWidth={isActive ? 2.3 : 1.8}
                  className={
                    isActive
                      ? "text-blue-600"
                      : "text-slate-400 group-hover:text-slate-600"
                  }
                />
                <span>{item.name}</span>
              </div>

              {item.count && (
                <span className="text-[10px] font-semibold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md">
                  {item.count}
                </span>
              )}

              {isActive && (
                <span className="absolute left-0 w-[3px] h-6 bg-blue-600 rounded-r-full" />
              )}
            </>
          )}
        </NavLink>
      );
    });

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onClose}
          className="lg:hidden fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-auto flex flex-col w-[260px] min-w-[260px] h-screen bg-white border-r border-slate-100 transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand */}
        <div className="h-[76px] flex items-center justify-between px-6 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Target size={21} className="text-white" strokeWidth={2.2} />
            </div>

            <div>
              <h1 className="text-[19px] font-extrabold tracking-[-0.8px] text-slate-900">
                NEXORA<span className="text-blue-600">.</span>
              </h1>
              <p className="text-[9px] font-semibold tracking-[2px] text-slate-400 uppercase -mt-0.5">
                {isGerman ? "Kundenplattform" : "Customer platform"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </div>

        {/* Workspace */}
        <div className="px-4 pt-6 pb-5 shrink-0">
          <button
            onClick={() => setWorkspaceOpen(!workspaceOpen)}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-blue-200 hover:bg-slate-50 transition-all"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                A
              </div>

              <div className="text-left min-w-0">
                <p className="text-xs font-bold text-slate-800 truncate">
                  Acme Corporation
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {isGerman ? "Kostenloser Arbeitsbereich" : "Free workspace"}
                </p>
              </div>
            </div>

            <ChevronDown
              size={16}
              className={`text-slate-400 transition-transform ${
                workspaceOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {workspaceOpen && (
            <div className="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-[11px] font-semibold text-slate-600">
                Acme Corporation
              </p>
              <p className="text-[10px] text-slate-400 mt-1">
                {isGerman ? "Aktueller Arbeitsbereich" : "Current workspace"}
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4">
          <p className="px-3 mb-3 text-[10px] font-bold tracking-[1.4px] uppercase text-slate-400">
            {isGerman ? "Arbeitsbereich" : "Workspace"}
          </p>

          <nav className="space-y-1">{renderNavigation(mainNavigation)}</nav>

          <div className="mt-8">
            <p className="px-3 mb-3 text-[10px] font-bold tracking-[1.4px] uppercase text-slate-400">
              {isGerman ? "Einblicke & Verwaltung" : "Insights & Management"}
            </p>

            <nav className="space-y-1">
              {renderNavigation(workspaceNavigation)}
            </nav>
          </div>

          <div className="mt-8 mb-6">
            <p className="px-3 mb-3 text-[10px] font-bold tracking-[1.4px] uppercase text-slate-400">
              {isGerman ? "Einstellungen" : "Preferences"}
            </p>

            <NavLink
              to="/settings"
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <Settings size={18} />
              {t("app.settings")}
            </NavLink>
          </div>
        </div>

        {/* Upgrade Card */}
        <div className="px-4 pb-4 shrink-0">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 p-4 text-white">
            <div className="absolute -right-7 -top-8 w-24 h-24 rounded-full bg-blue-500/20 blur-2xl" />

            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} className="text-blue-300" />
                <span className="text-[11px] font-bold text-blue-100">
                  NEXORA PRO
                </span>
              </div>

              <p className="text-sm font-bold">
                {isGerman ? "Entfalten Sie Ihr Wachstum" : "Unlock your growth"}
              </p>

              <p className="text-[10px] text-blue-100/70 mt-1 leading-relaxed">
                {isGerman
                  ? "Erhalten Sie erweiterte Einblicke und leistungsstarke CRM-Tools."
                  : "Get advanced insights and powerful CRM tools."}
              </p>

              <button className="mt-4 w-full flex items-center justify-center gap-2 rounded-lg bg-white py-2.5 text-xs font-bold text-blue-700 hover:bg-blue-50">
                <Zap size={14} />
                {isGerman ? "Pro entdecken" : "Explore Pro"}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between px-2 pt-4">
            <button className="flex items-center gap-2 text-[11px] font-medium text-slate-400 hover:text-slate-700">
              <Headphones size={15} />
              {isGerman ? "Support" : "Support"}
            </button>

            <button className="flex items-center gap-2 text-[11px] font-medium text-slate-400 hover:text-slate-700">
              <HelpCircle size={15} />
              {isGerman ? "Hilfe-Center" : "Help Center"}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 px-5 py-3 flex items-center justify-between shrink-0">
          <span className="text-[10px] text-slate-400">© 2026 Nexora Inc.</span>
          <span className="text-[10px] font-semibold text-slate-400">
            v1.0.0
          </span>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
