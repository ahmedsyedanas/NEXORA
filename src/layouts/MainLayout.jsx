import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

const MainLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { i18n } = useTranslation();

  const isGerman = i18n.language.startsWith("de");

  return (
    <div className="min-h-screen flex bg-[#f7f9fc]">
      {/* Sidebar */}
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Main Application */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <Topbar onMenuClick={() => setMobileOpen(true)} />

        {/* Page Content */}
        <main className="flex-1 w-full">
          <div className="max-w-[1800px] mx-auto px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Footer */}
        <footer className="px-5 sm:px-8 py-4 border-t border-slate-100 bg-white/70">
          <div className="max-w-[1800px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
            <p className="text-[10px] text-slate-400">
              © 2026 NEXORA CRM.{" "}
              {isGerman ? "Alle Rechte vorbehalten." : "All rights reserved."}
            </p>

            <div className="flex items-center gap-4 text-[10px] text-slate-400">
              <span className="hover:text-blue-600 cursor-pointer">
                {isGerman ? "Datenschutz" : "Privacy"}
              </span>

              <span className="hover:text-blue-600 cursor-pointer">
                {isGerman ? "Nutzungsbedingungen" : "Terms"}
              </span>

              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {isGerman
                  ? "Alle Systeme betriebsbereit"
                  : "All systems operational"}
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
