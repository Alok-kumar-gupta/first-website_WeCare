import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, HeartPulse, User, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../contexts/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, userProfile, isAdmin } = useAuth();
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Departments", path: "/departments" },
    { name: "Doctors", path: "/doctors" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 w-full bg-card-bg/80 backdrop-blur-md z-50 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-primary p-2 rounded-lg group-hover:bg-primary-dark transition-colors">
              <HeartPulse className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-text-main overflow-hidden relative">
              We<span className="text-primary">Care</span>
              <motion.div
                initial={{ transform: "translateX(-100%)" }}
                whileHover={{ transform: "translateX(100%)" }}
                transition={{ duration: 0.5 }}
                className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
              />
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-[14px] font-medium transition-colors hover:text-primary ${
                  isActive(link.path) ? "text-primary" : "text-text-muted"
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {user ? (
              <div className="flex items-center space-x-6">
                <Link
                  to="/my-appointments"
                  className={`text-[14px] font-medium transition-colors hover:text-primary ${
                    isActive("/my-appointments") ? "text-primary" : "text-text-muted"
                  }`}
                >
                  My Bookings
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className={`text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-md border transition-all ${
                      isActive("/admin") 
                        ? "bg-primary text-white border-primary" 
                        : "text-primary border-primary/20 hover:bg-primary/5"
                    }`}
                  >
                    Admin
                  </Link>
                )}
                <div className="flex items-center space-x-3 group cursor-pointer border-l border-border-subtle pl-6">
                  <div className="bg-accent p-1.5 rounded-full border border-primary/10">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[12px] font-bold text-text-main leading-none">
                      {userProfile?.displayName || user.displayName || 'User'}
                    </span>
                    <button 
                      onClick={() => signOut(auth)}
                      className="text-[10px] font-bold text-text-muted hover:text-red-500 uppercase tracking-widest text-left pt-1"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
                <Link
                  to="/appointment"
                  className="bg-primary text-white px-6 py-2.5 rounded-lg text-[14px] font-semibold hover:bg-primary-dark transition-all shadow-sm"
                >
                  Book Appointment
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-[14px] font-bold text-text-muted hover:text-primary transition-colors pr-2"
                >
                  Sign In
                </Link>
                <Link
                  to="/appointment"
                  className="bg-primary text-white px-6 py-2.5 rounded-lg text-[14px] font-semibold hover:bg-primary-dark transition-all"
                >
                  Book Appointment
                </Link>
              </div>
            )}
          </div>


          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-4 text-base font-medium rounded-lg ${
                    isActive(link.path)
                      ? "text-primary bg-accent"
                      : "text-text-muted hover:text-primary hover:bg-bg"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {user ? (
                <div className="pt-4 space-y-3">
                  <Link
                    to="/my-appointments"
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-4 text-base font-medium rounded-lg ${
                      isActive("/my-appointments")
                        ? "text-primary bg-accent"
                        : "text-text-muted hover:text-primary hover:bg-bg"
                    }`}
                  >
                    My Bookings
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setIsOpen(false)}
                      className={`block px-3 py-4 text-base font-bold rounded-lg border-2 ${
                        isActive("/admin")
                          ? "text-primary border-primary bg-accent"
                          : "text-primary border-primary/20 hover:bg-primary/5"
                      }`}
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <div className="px-3 py-3 border-t border-border-subtle flex items-center space-x-3">
                    <User className="h-5 w-5 text-primary" />
                    <span className="font-bold text-text-main">{userProfile?.displayName || user.displayName || 'User'}</span>
                  </div>
                  <button
                    onClick={() => { signOut(auth); setIsOpen(false); }}
                    className="flex items-center space-x-2 w-full px-3 py-3 text-red-500 font-bold"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-bold text-primary"
                >
                  Sign In
                </Link>
              )}

              <Link
                to="/appointment"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-primary text-white px-6 py-4 rounded-lg text-base font-semibold mt-4 shadow-sm"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
