import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Search,
  Bell,
  ChevronDown,
  HelpCircle,
  Command,
  Menu,
  User,
  Settings,
  LogOut,
  Sparkles,
} from "lucide-react";

const Topbar = ({ onMenuClick }) => {
  const { t, i18n } = useTranslation();

  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const isGerman = (i18n.resolvedLanguage || "de").startsWith("de");

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
  };

  const closeAll = () => {
    setShowNotifications(false);
    setShowProfile(false);
  };

  const currentLanguage = i18n.resolvedLanguage || "de";

  return (
    <header className="h-[76px] bg-white/90 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-30">
      <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Left Section */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600"
            aria-label="Open navigation"
          >
            <Menu size={21} />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900">
                {t("app.workspace")}
              </h2>
              <span className="text-slate-300">/</span>
              <span className="text-xs text-slate-400">
                {t("app.dashboard")}
              </span>
            </div>

            <p className="text-[11px] text-slate-400 mt-1 hidden sm:block">
              {isGerman
                ? "Willkommen zurück! Hier sind Ihre aktuellen Geschäftsaktivitäten."
                : "Welcome back! Here's what's happening with your business."}
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-1 sm:gap-3">
          {/* Search */}
          <div className="hidden md:flex items-center w-[220px] lg:w-[280px] h-10 px-3 gap-2 rounded-xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-50 transition-all">
            <Search size={16} className="text-slate-400 shrink-0" />

            <input
              type="text"
              placeholder={t("app.search")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none border-none text-xs text-slate-700 placeholder:text-slate-400 w-full min-w-0"
            />

            <div className="hidden lg:flex items-center gap-1 text-[10px] text-slate-400 border border-slate-200 bg-white rounded-md px-1.5 py-1 shrink-0">
              <Command size={10} />K
            </div>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              onClick={() => changeLanguage("de")}
              title="Deutsch"
              aria-label="Deutsch"
              className={`flex items-center gap-1.5 px-2 py-2 rounded-lg text-xs font-bold transition-all ${
                currentLanguage.startsWith("de")
                  ? "bg-white text-blue-700 shadow-sm ring-1 ring-slate-200"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <span className="text-base">🇩🇪</span>
              <span>DE</span>
            </button>

            <button
              onClick={() => changeLanguage("en")}
              title="English"
              aria-label="English"
              className={`flex items-center gap-1.5 px-2 py-2 rounded-lg text-xs font-bold transition-all ${
                currentLanguage.startsWith("en")
                  ? "bg-white text-blue-700 shadow-sm ring-1 ring-slate-200"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <span className="text-base">🇬🇧</span>
              <span>EN</span>
            </button>
          </div>

          {/* Help */}
          <button
            title="Help"
            className="hidden sm:flex w-9 h-9 items-center justify-center rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50"
          >
            <HelpCircle size={18} />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfile(false);
              }}
              className="relative w-10 h-10 flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              aria-label={t("app.notifications")}
            >
              <Bell size={19} strokeWidth={1.8} />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-12 w-[min(300px,calc(100vw-32px))] bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    {t("app.notifications")}
                  </h3>
                  <span className="text-[10px] text-blue-600 font-semibold">
                    {isGerman ? "2 neu" : "2 new"}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex gap-3 p-2 rounded-xl bg-blue-50/70">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                      <Sparkles size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">
                        {isGerman
                          ? "Neuer Interessent hinzugefügt"
                          : "New lead added"}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-1">
                        {isGerman
                          ? "Ein neuer Interessent wurde hinzugefügt."
                          : "A new lead was added to your pipeline."}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 p-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                      <Bell size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">
                        {isGerman ? "Aufgabenerinnerung" : "Task reminder"}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-1">
                        {isGerman
                          ? "Sie haben heute eine bevorstehende Aufgabe."
                          : "You have an upcoming task today."}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowNotifications(false)}
                  className="w-full mt-3 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-500 hover:text-blue-600"
                >
                  {isGerman ? "Schließen" : "Close notifications"}
                </button>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative pl-2 sm:pl-3 sm:border-l border-slate-100">
            <button
              onClick={() => {
                setShowProfile(!showProfile);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2 rounded-xl hover:bg-slate-50 p-1.5"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-md shadow-blue-500/20">
                AA
              </div>

              <div className="hidden xl:block text-left">
                <p className="text-xs font-bold text-slate-800">Admin User</p>
                <p className="text-[10px] text-slate-400">Administrator</p>
              </div>

              <ChevronDown
                size={15}
                className="hidden xl:block text-slate-400"
              />
            </button>

            {showProfile && (
              <div className="absolute right-0 top-12 w-52 bg-white rounded-xl shadow-xl border border-slate-100 p-2 z-50">
                <div className="px-3 py-2 border-b border-slate-100 mb-1">
                  <p className="text-xs font-bold text-slate-800">Admin User</p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    admin@nexora.com
                  </p>
                </div>

                <button
                  onClick={closeAll}
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs text-slate-600 hover:bg-slate-50"
                >
                  <User size={15} />
                  {isGerman ? "Mein Profil" : "My Profile"}
                </button>

                <button
                  onClick={closeAll}
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs text-slate-600 hover:bg-slate-50"
                >
                  <Settings size={15} />
                  {isGerman ? "Kontoeinstellungen" : "Account Settings"}
                </button>

                <button
                  onClick={closeAll}
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs text-red-500 hover:bg-red-50"
                >
                  <LogOut size={15} />
                  {isGerman ? "Abmelden" : "Sign Out"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
