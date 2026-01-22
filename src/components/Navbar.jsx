import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { 
  Home,
  Bell,
  Users,
  Calendar,
  GraduationCap,
  Trophy,
  Settings,
  LogOut,
  User,
  ChevronDown,
  Menu,
  X,
  Shield,
  BarChart3,
  Target,
  Wallet,
  Bot,
  MessageCircle,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function Navbar() {
  const { user, profile, role } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const navContainerRef = useRef(null);
  const navRef = useRef(null);

  // Generate gradient from theme colors
  const heroGradient = `linear-gradient(135deg, ${theme?.primaryColor || '#3B82F6'} 0%, ${theme?.secondaryColor || '#8B5CF6'} 100%)`;
  
  // Gradient text style
  const gradientTextStyle = {
    background: heroGradient,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    color: "transparent"
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMenuOpen(false);
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Avatar fallback (first letter of name or email)
  const avatarLetter = profile?.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "?";

  // Navigation links configuration based on role with icons
  const getNavLinks = () => {
    if (role === "admin") {
      return [
        { path: "/Dashboard", label: "Dashboard", icon: <Home className="w-4 h-4" /> },
        { path: "/directory", label: "Directory", icon: <Users className="w-4 h-4" /> },
        { path: "/events", label: "Events", icon: <Calendar className="w-4 h-4" /> },
        { path: "/mentorship", label: "Mentorship", icon: <GraduationCap className="w-4 h-4" /> },
        { path: "/fundraising", label: "Fundraising", icon: <Wallet className="w-4 h-4" /> },
        { path: "/achievement", label: "Achievements", icon: <Trophy className="w-4 h-4" /> },
        { path: "/chatbot", label: "AI Assistant", icon: <Bot className="w-4 h-4" /> },
        { path: "/chat", label: "Chat", icon: <MessageCircle className="w-4 h-4" /> },
        { path: "/announcements", label: "Announcements", icon: <Bell className="w-4 h-4" /> },
        
      ];
    } else if (role === "alumni" || role === "student") {
      return [
        { path: "/Dashboard", label: "Dashboard", icon: <Home className="w-4 h-4" /> },
        { path: "/events", label: "Events", icon: <Calendar className="w-4 h-4" /> },
        { path: "/mentorship", label: "Mentorship", icon: <GraduationCap className="w-4 h-4" /> },
        { path: "/fundraising", label: "Fundraising", icon: <Wallet className="w-4 h-4" /> },
        { path: "/achievement", label: "Achievements", icon: <Trophy className="w-4 h-4" /> },
        { path: "/chatbot", label: "AI Assistant", icon: <Bot className="w-4 h-4" /> },
        { path: "/chat", label: "Chat", icon: <MessageCircle className="w-4 h-4" /> },
        { path: "/announcements", label: "Announcements", icon: <Bell className="w-4 h-4" /> },
        
      ];
    }
    return [];
  };

  const navLinks = getNavLinks();

  // Check scroll position for navigation arrows
  useEffect(() => {
    const checkScroll = () => {
      if (navContainerRef.current && navRef.current) {
        const container = navContainerRef.current;
        const nav = navRef.current;
        const scrollLeft = container.scrollLeft;
        const maxScroll = nav.scrollWidth - container.clientWidth;
        
        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft < maxScroll - 5); // Small buffer
      }
    };

    checkScroll();
    window.addEventListener('resize', checkScroll);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkScroll);
  }, [navLinks]);

  const scrollNav = (direction) => {
    if (navContainerRef.current) {
      const scrollAmount = 200;
      navContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Navbar */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-white/20 border-b border-white/20 shadow-2xl"
      >
        <div className="max-w-full mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo - Fixed width */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex-shrink-0 w-48 lg:w-56 flex items-center"
            >
              <Link to="/home" className="flex items-center gap-3 group">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: heroGradient }}
                  >
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-0 rounded-xl border-2"
                    style={{ borderColor: theme?.primaryColor || '#3B82F6' }}
                  />
                </div>
                <div className="hidden lg:block">
                  <h1 className="text-xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                    AlumniConnect
                  </h1>
                  <p className="text-xs text-gray-400">Networking Platform</p>
                </div>
              </Link>
            </motion.div>

            {/* Desktop Navigation - Scrollable Container */}
            {user && (
              <div className="flex-1 flex items-center justify-center mx-4">
                <div className="hidden md:flex items-center relative w-full max-w-3xl">
                  {/* Left Scroll Button */}
                  {canScrollLeft && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => scrollNav('left')}
                      className="absolute left-0 z-10 p-2 rounded-full backdrop-blur-md bg-white/30 border border-white/20 shadow-lg -translate-x-1/2"
                      style={{ background: heroGradient }}
                    >
                      <ChevronLeft className="w-4 h-4 text-white" />
                    </motion.button>
                  )}

                  {/* Navigation Container */}
                  <div 
                    ref={navContainerRef}
                    className="flex-1 overflow-x-auto scrollbar-hide px-8"
                    onScroll={() => {
                      if (navContainerRef.current) {
                        const scrollLeft = navContainerRef.current.scrollLeft;
                        const maxScroll = navContainerRef.current.scrollWidth - navContainerRef.current.clientWidth;
                        setCanScrollLeft(scrollLeft > 0);
                        setCanScrollRight(scrollLeft < maxScroll - 5);
                      }
                    }}
                  >
                    <nav 
                      ref={navRef}
                      className="flex items-center gap-1 py-1 min-w-max"
                    >
                      {navLinks.map((item) => (
                        <motion.div
                          key={item.path}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-shrink-0"
                        >
                          <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                              `flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-300 whitespace-nowrap ${
                                isActive
                                  ? "text-white"
                                  : "text-gray-300 hover:text-black hover:bg-black/20"
                              }`
                            }
                            style={({ isActive }) => 
                              isActive ? { background: heroGradient } : {}
                            }
                          >
                            {item.icon}
                            <span className="font-medium text-sm lg:text-base">{item.label}</span>
                          </NavLink>
                        </motion.div>
                      ))}
                    </nav>
                  </div>

                  {/* Right Scroll Button */}
                  {canScrollRight && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => scrollNav('right')}
                      className="absolute right-0 z-10 p-2 rounded-full backdrop-blur-md bg-black/30 border border-black/20 shadow-lg translate-x-1/2"
                      style={{ background: heroGradient }}
                    >
                      <ChevronRight className="w-4 h-4 text-white" />
                    </motion.button>
                  )}
                </div>
              </div>
            )}

            {/* User Actions - Fixed width */}
            <div className="flex-shrink-0 w-32 lg:w-48 flex items-center justify-end gap-3">
              {!user ? (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/"
                    className="px-4 py-2 text-sm text-white rounded-xl hover:opacity-90 transition-colors backdrop-blur-sm font-medium"
                    style={{ background: heroGradient }}
                  >
                    Login
                  </Link>
                </motion.div>
              ) : (
                <>
                  {/* Notification Bell */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    // onClick={() => navigate("/Notifications")}
                    className="relative p-2 rounded-xl backdrop-blur-md bg-black/20 border border-black/20 shadow-lg hidden md:block"
                  >
                    <Bell className="w-5 h-5 text-gray-300" />
                    
                  </motion.button>

                  {/* Mobile Menu Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden p-2 rounded-lg hover:bg-black/20 text-gray-300"
                  >
                    {mobileMenuOpen ? (
                      <X className="w-5 h-5" />
                    ) : (
                      <Menu className="w-5 h-5" />
                    )}
                  </motion.button>

                  {/* Desktop User Avatar & Dropdown */}
                  <div className="relative hidden md:block">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setMenuOpen(!menuOpen)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer hover:bg-black/20 transition-colors"
                    >
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                        style={{ background: heroGradient }}
                      >
                        {avatarLetter}
                      </div>
                      <div className="hidden lg:block truncate max-w-[100px]">
                        <p className="text-white font-medium text-sm truncate">{profile?.name || "User"}</p>
                        <p className="text-gray-400 text-xs truncate">{role?.toUpperCase()}</p>
                      </div>
                      <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
                    </motion.div>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {menuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute right-0 mt-2 w-56 backdrop-blur-xl bg-black/30 rounded-2xl shadow-2xl overflow-hidden border border-black/20"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {/* User Info */}
                          <div className="p-3 border-b border-black/20">
                            <div className="flex items-center gap-3">
                              <div 
                                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
                                style={{ background: heroGradient }}
                              >
                                {avatarLetter}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-white font-bold text-sm truncate">{profile?.name || "User"}</p>
                                <p className="text-gray-400 text-xs truncate">{profile?.email || user.email}</p>
                                <span 
                                  className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full truncate"
                                  style={{ 
                                    background: `${theme?.primaryColor || '#3B82F6'}20`,
                                    color: theme?.primaryColor || '#3B82F6'
                                  }}
                                >
                                  {role?.toUpperCase()}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Menu Items */}
                          <div className="p-1">
                            <Link
                              to="/userprofile"
                              onClick={() => setMenuOpen(false)}
                              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-200 hover:text-white hover:bg-black/20 transition-colors group"
                            >
                              
                              <User className="w-4 h-4 group-hover:scale-110 transition-transform" />
                              <span className="text-sm">Profile</span>
                            </Link>
                            <Link
                              to="/setting"
                              onClick={() => setMenuOpen(false)}
                              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-200 hover:text-white hover:bg-black/20 transition-colors group"
                            >
                              
                              <Settings className="w-4 h-4 group-hover:scale-110 transition-transform" />
                              <span className="text-sm">Settings</span>
                            </Link>

                            <button
                              onClick={handleLogout}
                              className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-red-300 hover:text-red-100 hover:bg-red-500/20 transition-colors group"
                            >
                              <LogOut className="w-4 h-4 group-hover:scale-110 transition-transform" />
                              <span className="text-sm">Logout</span>
                            </button>
                          </div>

                          {/* Theme Info */}
                          <div className="p-2 bg-black/20 border-t border-black/20">
                            <p className="text-gray-400 text-xs text-center truncate">
                              Using <span style={{ color: theme?.primaryColor }}>{theme?.primaryColor}</span> theme
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && user && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden backdrop-blur-xl bg-black/30 border-t border-black/20"
            >
              <div className="px-3 py-2 space-y-1">
                {navLinks.map((item) => (
                  <motion.div
                    key={item.path}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2 rounded-xl transition-all ${
                          isActive
                            ? "text-white"
                            : "text-gray-300 hover:text-white hover:bg-black/20"
                        }`
                      }
                      style={({ isActive }) => 
                        isActive ? { background: heroGradient } : {}
                      }
                    >
                      {item.icon}
                      <span className="font-medium text-sm">{item.label}</span>
                    </NavLink>
                  </motion.div>
                ))}

                {/* Mobile User Info */}
                <div className="pt-3 mt-3 border-t border-black/20">
                  <div className="flex items-center gap-3 px-3 py-2">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                      style={{ background: heroGradient }}
                    >
                      {avatarLetter}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium text-sm truncate">{profile?.name || "User"}</p>
                      <p className="text-gray-400 text-xs truncate">{role?.toUpperCase()}</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Link
                      to="/userprofile"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-300 hover:text-white hover:bg-black/20"
                    >
                      <User className="w-4 h-4" />
                      <span className="text-sm">Profile</span>
                    </Link>
                    
                    {role === "admin" && (
                      <Link
                        to="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-300 hover:text-white hover:bg-black/20"
                      >
                        <Shield className="w-4 h-4" />
                        <span className="text-sm">Admin Panel</span>
                      </Link>
                    )}

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-red-300 hover:text-red-100 hover:bg-red-500/20"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm">Logout</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Add CSS for hiding scrollbar */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
}