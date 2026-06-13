import { useState, useEffect, useMemo, useCallback } from "react";
import { AppContext } from "./context/AppContext";
import LoginPage from "./components/pages/LoginPage";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import Footer from "./components/layout/Footer";
import PageRouter from "./components/pages/PageRouter";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem("schoolPortalDarkMode");
      if (saved !== null) return JSON.parse(saved);
    } catch {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [notifications, setNotifications] = useState([]);

  // Dark mode
  useEffect(() => {
    const htmlElement = document.documentElement;
    if (dark) {
      htmlElement.classList.add("dark");
    } else {
      htmlElement.classList.remove("dark");
    }
    localStorage.setItem("schoolPortalDarkMode", JSON.stringify(dark));
  }, [dark]);

  // Listen for system dark mode changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => {
      const saved = localStorage.getItem("schoolPortalDarkMode");
      if (saved === null) {
        setDark(e.matches);
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  function handleLogin(user) {
    setCurrentUser(user);
    setNotifications(user.notifications.map((n) => ({ ...n })));
    setActivePage("dashboard");
  }

  function handleLogout() {
    setCurrentUser(null);
    setNotifications([]);
    setActivePage("dashboard");
    setSidebarOpen(false);
  }

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const dismissNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const ctx = useMemo(
    () => ({
      currentUser,
      activePage,
      setActivePage,
      sidebarOpen,
      setSidebarOpen,
      dark,
      setDark,
      notifications,
      setNotifications,
      markAllRead,
      dismissNotification,
      unreadCount,
    }),
    [
      currentUser,
      activePage,
      sidebarOpen,
      dark,
      notifications,
      unreadCount,
      markAllRead,
      dismissNotification,
    ],
  );

  if (!currentUser) {
    return (
      <AppContext.Provider value={ctx}>
        <LoginPage onLogin={handleLogin} dark={dark} setDark={setDark} />
      </AppContext.Provider>
    );
  }

  return (
    <AppContext.Provider value={ctx}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 flex">
        <div className="hidden lg:block fixed inset-y-0 left-0 z-40">
          <Sidebar />
        </div>

        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div
          className={`fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 ease-in-out lg:hidden ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <Sidebar isMobile />
        </div>

        <div className="flex-1 flex flex-col min-h-screen lg:ml-64">
          <Topbar onLogout={handleLogout} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="max-w-6xl mx-auto w-full">
              <PageRouter />
            </div>
          </main>
          <Footer />
        </div>
      </div>
    </AppContext.Provider>
  );
}
