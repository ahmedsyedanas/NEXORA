import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Bell,
  ShieldCheck,
  Building2,
  Camera,
  Save,
  Check,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Upload,
  Globe,
  Clock,
} from "lucide-react";
import { useToast } from "../../components/common/ToastProvider";

const Settings = () => {
  const { success, info, warning } = useToast();

  const [activeTab, setActiveTab] = useState("General");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const [workspace, setWorkspace] = useState({
    name: "Acme Corporation",
    email: "hello@acme.com",
    website: "www.acme.com",
    timezone: "Europe/Berlin",
    language: "English",
  });

  const [profile, setProfile] = useState({
    name: "Alex Morgan",
    email: "alex@nexora.com",
    jobTitle: "Workspace Administrator",
    phone: "+49 123 456 789",
  });

  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    newLeads: true,
    dealUpdates: true,
    taskReminders: false,
    weeklyReport: true,
    productUpdates: false,
  });

  const [security, setSecurity] = useState({
    twoFactor: true,
    loginAlerts: true,
    sessionTimeout: "30 minutes",
  });

  const tabs = [
    { name: "General", icon: Building2 },
    { name: "Profile", icon: User },
    { name: "Notifications", icon: Bell },
    { name: "Security", icon: ShieldCheck },
  ];

  const handleSave = () => {
    success(`${activeTab} settings saved successfully.`, {
      title: "Changes Saved",
    });
  };

  const toggleNotification = (key, title) => {
    setNotifications((current) => ({
      ...current,
      [key]: !current[key],
    }));

    info(`${title} preference updated.`, {
      title: "Preference Updated",
    });
  };

  const toggleSecurity = (key, title) => {
    setSecurity((current) => ({
      ...current,
      [key]: !current[key],
    }));

    info(`${title} setting updated.`, {
      title: "Security Updated",
    });
  };

  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative w-11 h-6 shrink-0 rounded-full transition-colors ${
        checked ? "bg-blue-600" : "bg-slate-200"
      }`}
    >
      <span
        className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );

  const InputField = ({
    label,
    value,
    onChange,
    placeholder,
    type = "text",
  }) => (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
      />
    </div>
  );

  const SettingRow = ({ title, description, checked, onChange }) => (
    <div className="flex items-center justify-between gap-5 py-5 border-b border-slate-100 last:border-0">
      <div>
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );

  const handlePasswordUpdate = () => {
    if (password.length < 8) {
      warning("Password must contain at least 8 characters.", {
        title: "Password Too Short",
      });
      return;
    }

    warning(
      "Password updates require a connected backend. No password was changed.",
      {
        title: "Demo Mode",
        duration: 5000,
      },
    );
    setPassword("");
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-2">
            <span>Workspace</span>
            <span>/</span>
            <span className="text-blue-600">Settings</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Settings
          </h1>

          <p className="text-sm text-slate-500 mt-1.5">
            Manage your workspace preferences and account settings.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20"
        >
          <Save size={18} />
          Save Changes
        </button>
      </div>

      {/* Settings Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-6 items-start">
        {/* Sidebar */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-3">
          <div className="px-3 py-3 mb-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Preferences
            </p>
          </div>

          <div className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.name;

              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }`}
                >
                  <Icon size={18} />
                  {tab.name}
                  {active && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-5 p-4 bg-gradient-to-br from-slate-50 to-blue-50/70 rounded-xl border border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
              <ShieldCheck size={19} />
            </div>
            <p className="text-xs font-bold text-slate-800">
              Your workspace is protected
            </p>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              Review your security preferences regularly to keep your account
              safe.
            </p>
          </div>
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
        >
          {/* General */}
          {activeTab === "General" && (
            <>
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">
                  General Settings
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Configure your company workspace information.
                </p>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-blue-600/20">
                    AC
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Workspace Logo
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Your company identity across NEXORA.
                    </p>
                    <button
                      onClick={() =>
                        info(
                          "Logo upload will be available in a future version.",
                          {
                            title: "Demo Feature",
                          },
                        )
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 mt-2 hover:text-blue-700"
                    >
                      <Upload size={13} />
                      Change logo
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <InputField
                    label="Workspace Name"
                    value={workspace.name}
                    onChange={(e) =>
                      setWorkspace({ ...workspace, name: e.target.value })
                    }
                  />
                  <InputField
                    label="Company Email"
                    value={workspace.email}
                    onChange={(e) =>
                      setWorkspace({ ...workspace, email: e.target.value })
                    }
                    type="email"
                  />
                  <InputField
                    label="Website"
                    value={workspace.website}
                    onChange={(e) =>
                      setWorkspace({ ...workspace, website: e.target.value })
                    }
                  />

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                      Timezone
                    </label>
                    <select
                      value={workspace.timezone}
                      onChange={(e) =>
                        setWorkspace({ ...workspace, timezone: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-700"
                    >
                      <option value="Europe/Berlin">Berlin (GMT+1/+2)</option>
                      <option value="Europe/London">London (GMT+0/+1)</option>
                      <option value="America/New_York">New York</option>
                      <option value="Asia/Karachi">Karachi (GMT+5)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                      Language
                    </label>
                    <select
                      value={workspace.language}
                      onChange={(e) =>
                        setWorkspace({ ...workspace, language: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-700"
                    >
                      <option>English</option>
                      <option>German</option>
                      <option>Urdu</option>
                    </select>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Profile */}
          {activeTab === "Profile" && (
            <>
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">
                  Personal Profile
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Update your personal account information.
                </p>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold">
                      AM
                    </div>
                    <button
                      onClick={() =>
                        info("Profile photo upload is a demo feature.", {
                          title: "Demo Feature",
                        })
                      }
                      className="absolute bottom-0 right-0 w-7 h-7 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 shadow-sm"
                    >
                      <Camera size={13} />
                    </button>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Profile Photo
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      JPG or PNG. Demo profile image.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <InputField
                    label="Full Name"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                  />
                  <InputField
                    label="Email Address"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                    type="email"
                  />
                  <InputField
                    label="Job Title"
                    value={profile.jobTitle}
                    onChange={(e) =>
                      setProfile({ ...profile, jobTitle: e.target.value })
                    }
                  />
                  <InputField
                    label="Phone Number"
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({ ...profile, phone: e.target.value })
                    }
                  />
                </div>

                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex gap-3">
                  <User size={18} className="text-blue-600 shrink-0" />
                  <p className="text-xs text-blue-700 leading-relaxed">
                    Your profile details are displayed to other members of your
                    workspace.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Notifications */}
          {activeTab === "Notifications" && (
            <>
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">
                  Notification Preferences
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Choose which updates you want to receive.
                </p>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Email Notifications
                    </p>
                    <p className="text-xs text-slate-400">
                      Manage your email updates.
                    </p>
                  </div>
                </div>

                <SettingRow
                  title="Email Updates"
                  description="Receive important workspace announcements."
                  checked={notifications.emailUpdates}
                  onChange={() =>
                    toggleNotification("emailUpdates", "Email Updates")
                  }
                />
                <SettingRow
                  title="New Leads"
                  description="Get notified when a new lead is added."
                  checked={notifications.newLeads}
                  onChange={() => toggleNotification("newLeads", "New Leads")}
                />
                <SettingRow
                  title="Deal Updates"
                  description="Receive updates when a deal changes."
                  checked={notifications.dealUpdates}
                  onChange={() =>
                    toggleNotification("dealUpdates", "Deal Updates")
                  }
                />
                <SettingRow
                  title="Task Reminders"
                  description="Get reminders about upcoming tasks."
                  checked={notifications.taskReminders}
                  onChange={() =>
                    toggleNotification("taskReminders", "Task Reminders")
                  }
                />
                <SettingRow
                  title="Weekly Reports"
                  description="Receive a weekly performance summary."
                  checked={notifications.weeklyReport}
                  onChange={() =>
                    toggleNotification("weeklyReport", "Weekly Reports")
                  }
                />
                <SettingRow
                  title="Product Updates"
                  description="Hear about new NEXORA features."
                  checked={notifications.productUpdates}
                  onChange={() =>
                    toggleNotification("productUpdates", "Product Updates")
                  }
                />
              </div>
            </>
          )}

          {/* Security */}
          {activeTab === "Security" && (
            <>
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">
                  Security & Access
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Manage account protection preferences.
                </p>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Account Protection
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Review your account security options.
                    </p>
                  </div>
                </div>

                <SettingRow
                  title="Two-Factor Authentication"
                  description="Add an extra layer of protection to your account."
                  checked={security.twoFactor}
                  onChange={() =>
                    toggleSecurity("twoFactor", "Two-Factor Authentication")
                  }
                />

                <SettingRow
                  title="Login Alerts"
                  description="Get notified about new account sign-ins."
                  checked={security.loginAlerts}
                  onChange={() => toggleSecurity("loginAlerts", "Login Alerts")}
                />

                <div className="pt-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    Session Timeout
                  </label>
                  <select
                    value={security.sessionTimeout}
                    onChange={(e) => {
                      setSecurity({
                        ...security,
                        sessionTimeout: e.target.value,
                      });
                      info("Session timeout preference updated.", {
                        title: "Security Updated",
                      });
                    }}
                    className="w-full sm:w-72 px-4 py-3 border border-slate-200 rounded-xl text-sm"
                  >
                    <option>15 minutes</option>
                    <option>30 minutes</option>
                    <option>1 hour</option>
                    <option>4 hours</option>
                  </select>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Lock size={18} className="text-slate-500" />
                    <p className="text-sm font-bold text-slate-800">
                      Change Password
                    </p>
                  </div>

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full px-4 py-3 pr-12 border border-slate-200 rounded-xl text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>

                  <button
                    onClick={handlePasswordUpdate}
                    className="mt-3 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold"
                  >
                    Update Password
                  </button>

                  <p className="text-[11px] text-slate-400 mt-2">
                    Password changes are UI-only in this demo.
                  </p>
                </div>

                <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex gap-3">
                  <ShieldCheck size={18} className="text-amber-600 shrink-0" />
                  <p className="text-xs text-amber-700 leading-relaxed">
                    These are demonstration settings. Real authentication,
                    password updates and two-factor verification require a
                    connected backend.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Footer */}
          <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-[11px] text-slate-400">
              Demo workspace · Preferences are currently local to this session
            </p>

            <button
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold"
            >
              <Save size={14} />
              Save Changes
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;
