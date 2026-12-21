import { useState , useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../../Hooks/useTheme";
import { HiHome, HiUserCircle, HiMenu, HiX, HiSun, HiMoon,HiOutlineLogout  } from "react-icons/hi";
import { AuthContext } from "../../Context/AuthContext";



export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const {userLogin, setUserLogin} = useContext(AuthContext);

  const closeAll = () => {
    setIsMenuOpen(false);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? "text-cyan-600 dark:text-cyan-400 after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:w-6 after:rounded-full after:bg-gradient-to-r after:from-cyan-500 after:to-blue-600"
        : "text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-cyan-50/60 dark:hover:bg-cyan-950/40"
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${
      isActive
        ? "bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950/40 dark:to-blue-950/40 text-cyan-700 dark:text-cyan-400"
        : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
    }`;

    function logout() {
      localStorage.removeItem("userToken");
      setUserLogin(null);
      navigate("/login")
    }

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-b border-slate-200/70 dark:border-slate-800/70 shadow-sm shadow-slate-100/50 dark:shadow-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/")}
              className="flex cursor-pointer items-center gap-2 group"
              aria-label="Go to home"
            >
              <div className="w-7 h-7 rounded-xl overflow-hidden">
                <img src="/logo.png" alt="Flux logo" className="w-full h-full object-cover" />
              </div>
              <span className="hidden sm:block text-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Flux
              </span>
            </button>
          </div>

          {/* Desktop Navigation: the 4 links only */}
          <div className="hidden md:flex items-center gap-1">
            {userLogin ? ( <>
                        <NavLink to="/home" className={navLinkClass}>
              <HiHome className="w-5 h-5" />
              <span>Home</span>
            </NavLink>
            <NavLink to="/profile" className={navLinkClass}>
              <HiUserCircle className="w-5 h-5" />
              <span>Profile</span>
            </NavLink>
            <button onClick={logout} className="cursor-pointer relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-cyan-50/60 dark:hover:bg-cyan-950/40">
              <HiOutlineLogout className="w-5 h-5"/>
              Logout
            </button>
            </>) : (<>
                        <NavLink to="/register" className={navLinkClass}>
              <span>Register</span>
            </NavLink>
            <NavLink to="/login" className={navLinkClass}>
              <span>Login</span>
            </NavLink>
            </>)}
          </div>

          {/* Desktop Right Section: theme toggle only */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="cursor-pointer p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-cyan-50/60 dark:hover:bg-cyan-950/40 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <HiSun className="w-5 h-5" />
              ) : (
                <HiMoon className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-1">
            <button
              onClick={toggleTheme}
              className="cursor-pointer p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-cyan-50/60 dark:hover:bg-cyan-950/40 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <HiSun className="w-5 h-5" />
              ) : (
                <HiMoon className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="cursor-pointer p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all duration-200"
              aria-label="Open menu"
            >
              {isMenuOpen ? (
                <HiX className="w-6 h-6" />
              ) : (
                <HiMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu: same 4 links */}
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-slate-900/20 dark:bg-slate-950/40 backdrop-blur-sm md:hidden z-10"
            onClick={closeAll}
          ></div>
          <div className="md:hidden absolute w-full bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shadow-lg shadow-slate-200/30 dark:shadow-slate-950/60 z-20">
            <div className="px-4 py-3 space-y-1">
              {userLogin ? (<>
                            <NavLink to="/home" className={mobileLinkClass} onClick={closeAll}>
                <HiHome className="w-5 h-5" />
                <span>Home</span>
              </NavLink>
              <NavLink to="/profile" className={mobileLinkClass} onClick={closeAll}>
                <HiUserCircle className="w-5 h-5" />
                <span>Profile</span>
              </NavLink>
              <button onClick={logout} className={`cursor-pointer w-100 ${mobileLinkClass({ isActive: false })}`}>
                <HiOutlineLogout className="w-5 h-5"/>
              Logout
            </button>
              </>) : ( <>
              <NavLink to="/register" className={mobileLinkClass} onClick={closeAll}>
                <span>Register</span>
              </NavLink>
              <NavLink to="/login" className={mobileLinkClass} onClick={closeAll}>
                <span>Login</span>
              </NavLink>
              </>)}
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
