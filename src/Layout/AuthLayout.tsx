import { Link, Outlet, useNavigate } from "react-router-dom";
import { HiArrowLeft, HiMoon, HiSun } from "react-icons/hi";
import { useTheme } from "../Hooks/useTheme";


export default function AuthLayout() {
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/90 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate("/")}
            className="flex cursor-pointer items-center gap-2"
            aria-label="Go to home"
          >
            <div className="h-7 w-7 overflow-hidden rounded-xl">
              <img
                src="/logo.png"
                alt="Flux logo"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-xl font-bold text-transparent">
              Flux
            </span>
          </button>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleTheme}
              className="cursor-pointer rounded-lg p-2 text-slate-600 transition-all duration-200 hover:bg-cyan-50/60 hover:text-cyan-600 dark:text-slate-300 dark:hover:bg-cyan-950/40 dark:hover:text-cyan-400"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <HiSun className="h-5 w-5" />
              ) : (
                <HiMoon className="h-5 w-5" />
              )}
            </button>

            <Link
              to="/home"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-cyan-50/60 hover:text-cyan-600 dark:text-slate-300 dark:hover:bg-cyan-950/40 dark:hover:text-cyan-400"
            >
              <HiArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to home</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
