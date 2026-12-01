import React, { useState } from 'react';
import { LifeDropLogo } from './LifeDropLogo.tsx';
import { useTheme } from '../context/ThemeContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  User, 
  LogOut, 
  LayoutDashboard, 
  ShieldAlert, 
  HeartHandshake, 
  Droplet 
} from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, donorProfile, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'find-donors', label: 'Find Donors' },
    { id: 'become-donor', label: 'Become a Donor' },
    { id: 'request-blood', label: 'Request Blood' },
    { id: 'emergency-guidance', label: 'Emergency Guide' },
    { id: 'about', label: 'About Us' }
  ];

  const handleLinkClick = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-6">
        
        {/* Zone 1: Brand Wordmark */}
        <button 
          onClick={() => handleLinkClick('home')}
          className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-lg shrink-0 text-left"
          aria-label="LifeDrop Home"
        >
          <LifeDropLogo size="md" />
        </button>

        {/* Zone 2: Navigation Links (Single-Line Text Links) */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`transition-colors whitespace-nowrap cursor-pointer py-1 ${
                  isActive
                    ? 'text-red-600 dark:text-red-500 font-semibold border-b-2 border-red-600'
                    : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions (Theme Toggle + User Session / Login + Primary CTA) */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Light / Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            className="p-2 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 text-neutral-700" />
            ) : (
              <Sun className="w-5 h-5 text-amber-400" />
            )}
          </button>

          {/* User Account / Auth Menu */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1.5 pl-3 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
              >
                <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-950/80 text-red-600 flex items-center justify-center font-bold text-xs uppercase">
                  {user.fullName[0]}
                </div>
                <span className="hidden sm:inline max-w-[110px] truncate">{user.fullName.split(' ')[0]}</span>
                {user.role === 'admin' && (
                  <span className="text-[10px] uppercase font-bold text-red-600 dark:text-red-400">Admin</span>
                )}
              </button>

              {/* User Dropdown */}
              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 shadow-xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-neutral-100 dark:border-neutral-700/60">
                    <p className="text-xs font-semibold text-neutral-900 dark:text-white truncate">{user.fullName}</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">{user.email}</p>
                    <span className="inline-block mt-1 text-[11px] font-medium text-neutral-600 dark:text-neutral-300 capitalize">
                      Role: {user.role} {donorProfile?.bloodGroup ? `(${donorProfile.bloodGroup})` : ''}
                    </span>
                  </div>

                  {user.role === 'admin' && (
                    <button
                      onClick={() => handleLinkClick('admin-dashboard')}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 flex items-center gap-2 cursor-pointer"
                    >
                      <LayoutDashboard className="w-4 h-4 text-red-600" />
                      Admin Control Center
                    </button>
                  )}

                  {user.role === 'donor' && (
                    <button
                      onClick={() => handleLinkClick('donor-dashboard')}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 flex items-center gap-2 cursor-pointer"
                    >
                      <Droplet className="w-4 h-4 text-red-600" />
                      Donor Dashboard
                    </button>
                  )}

                  <button
                    onClick={() => handleLinkClick('requester-dashboard')}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 flex items-center gap-2 cursor-pointer"
                  >
                    <HeartHandshake className="w-4 h-4 text-red-600" />
                    My Blood Requests
                  </button>

                  <button
                    onClick={() => {
                      logout();
                      setUserDropdownOpen(false);
                      onNavigate('home');
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 flex items-center gap-2 border-t border-neutral-100 dark:border-neutral-700/60 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => handleLinkClick('login')}
              className="text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Sign In
            </button>
          )}

          {/* Primary Action Button */}
          <button
            onClick={() => handleLinkClick('request-blood')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm shadow-red-600/30 transition-all cursor-pointer whitespace-nowrap active:scale-95"
          >
            <ShieldAlert className="w-4 h-4" />
            Request Blood
          </button>

          {/* Mobile menu hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === link.id
                  ? 'bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 font-semibold'
                  : 'text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
            >
              {link.label}
            </button>
          ))}

          <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 space-y-2">
            <button
              onClick={() => handleLinkClick('request-blood')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4" />
              Request Blood Immediately
            </button>

            {!user ? (
              <button
                onClick={() => handleLinkClick('login')}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-neutral-800 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-700 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <User className="w-4 h-4" />
                Sign In / Register
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                {user.role === 'donor' && (
                  <button
                    onClick={() => handleLinkClick('donor-dashboard')}
                    className="p-2.5 text-xs font-semibold text-center rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
                  >
                    Donor Dashboard
                  </button>
                )}
                {user.role === 'admin' && (
                  <button
                    onClick={() => handleLinkClick('admin-dashboard')}
                    className="p-2.5 text-xs font-semibold text-center rounded-lg bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300"
                  >
                    Admin Dashboard
                  </button>
                )}
                <button
                  onClick={() => handleLinkClick('requester-dashboard')}
                  className="p-2.5 text-xs font-semibold text-center rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
                >
                  My Requests
                </button>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                    onNavigate('home');
                  }}
                  className="p-2.5 text-xs font-semibold text-center rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
