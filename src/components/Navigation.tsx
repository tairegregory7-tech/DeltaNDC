import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useDatabase } from '../context/DatabaseContext';
import { Drawer, Button } from './Primitives';
import { 
  Menu, Vote, CheckSquare, GraduationCap, Calendar, 
  Trophy, Info, LogIn, Moon, Sun, ChevronRight 
} from 'lucide-react';

export const NAVIGATION_REGISTRY = [
  { path: '/', label: 'Home', icon: Vote },
  { path: '/register', label: 'Join Movement', icon: CheckSquare },
  { path: '/candidates', label: 'Candidates', icon: Vote },
  { path: '/learn', label: 'Learn', icon: GraduationCap },
  { path: '/events', label: 'Events', icon: Calendar },
  { path: '/quiz', label: 'Quiz Hub', icon: Trophy },
  { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { path: '/about', label: 'About Us', icon: Info },
];

// Responsive Navbar
export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { organizations } = useDatabase();
  const org = organizations?.[0];
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 dark:border-neutral-900 dark:bg-neutral-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Logo Identity */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-gray-100 overflow-hidden shadow-sm transition-transform group-hover:scale-105">
              <img src="/input_file_0.png" alt="Logo" className="h-9 w-9 object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-tight text-gray-950 dark:text-neutral-50 leading-none">
                {org?.short_name || org?.name || 'Initiative'}
              </span>
              <span className="text-[10px] font-mono tracking-widest text-brand-green uppercase font-semibold mt-0.5">
                Support Initiative
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {NAVIGATION_REGISTRY.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  px-3.5 py-2 rounded-lg text-sm font-sans font-medium transition-colors duration-150
                  ${isActive 
                    ? 'text-brand-green bg-brand-green/5 dark:bg-brand-green/10 font-semibold' 
                    : 'text-gray-600 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-neutral-200 hover:bg-gray-50 dark:hover:bg-neutral-900'}
                `}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2.5 rounded-lg text-gray-500 hover:text-gray-900 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-gray-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Login Button CTA */}
            <Link to="/login" className="hidden sm:inline-flex">
              <Button variant="outline" size="sm" leftIcon={<LogIn className="w-4 h-4" />}>
                Login
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open navigation drawer"
              className="md:hidden p-2.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-neutral-400 dark:hover:text-neutral-200 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <Drawer
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        title="Menu"
        position="right"
      >
        <div className="flex flex-col gap-4 py-2">
          <nav className="flex flex-col gap-1">
            {NAVIGATION_REGISTRY.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  className={({ isActive }) => `
                    flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-sans font-medium transition-colors duration-150
                    ${isActive 
                      ? 'text-brand-green bg-brand-green/5 dark:bg-brand-green/10 font-bold' 
                      : 'text-gray-700 dark:text-neutral-300 hover:text-gray-900 dark:hover:text-neutral-100 hover:bg-gray-50 dark:hover:bg-neutral-800'}
                  `}
                >
                  <Icon className="w-5 h-5 text-gray-400 dark:text-neutral-500" />
                  <span className="flex-1">{item.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-30" />
                </NavLink>
              );
            })}
          </nav>

          <hr className="border-gray-100 dark:border-neutral-800 my-2" />

          {/* Mobile Login Button CTA */}
          <Link to="/login" onClick={() => setIsMobileOpen(false)} className="w-full">
            <Button variant="primary" size="md" className="w-full" leftIcon={<LogIn className="w-4 h-4" />}>
              Member Sign In
            </Button>
          </Link>
        </div>
      </Drawer>
    </>
  );
}

// Global Responsive Footer
export function Footer() {
  const { organizations } = useDatabase();
  const org = organizations?.[0];

  return (
    <footer className="border-t border-gray-100 bg-white dark:border-neutral-900 dark:bg-neutral-950/40">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo and brief definition */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-gray-100 overflow-hidden shadow-sm">
                <img src="/input_file_0.png" alt="Logo" className="h-7 w-7 object-contain" />
              </div>
              <span className="font-display text-sm font-bold tracking-tight text-gray-950 dark:text-neutral-50">
                {org?.name || 'Initiative'}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-neutral-400 max-w-sm leading-relaxed">
              {org?.description || 'Supporting political alignment, civic participation, and democratic representation across constituencies and campus chapters.'}
            </p>
          </div>

          {/* Quick Links column */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-neutral-500 mb-3">
              Organization
            </h4>
            <ul className="flex flex-col gap-2">
              {NAVIGATION_REGISTRY.slice(0, 4).map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-xs text-gray-600 dark:text-neutral-400 hover:text-brand-green dark:hover:text-brand-green transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Policy column */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-neutral-500 mb-3">
              Platform
            </h4>
            <ul className="flex flex-col gap-2">
              {NAVIGATION_REGISTRY.slice(4).map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-xs text-gray-600 dark:text-neutral-400 hover:text-brand-green dark:hover:text-brand-green transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/about" className="text-xs text-gray-600 dark:text-neutral-400 hover:text-brand-green dark:hover:text-brand-green transition-colors">
                  Transparency Code
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-100 dark:border-neutral-900 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-mono text-gray-400 dark:text-neutral-600">
            &copy; 2026 HOUSE OF OROH. ALL RIGHTS RESERVED. MACHINE 01 MVP
          </p>
          <div className="flex gap-4">
            <span className="text-[10px] font-mono text-gray-400 dark:text-neutral-600">
              STATUS: STAGE 1 CERTIFIED
            </span>
            <span className="text-[10px] font-mono text-gray-400 dark:text-neutral-600">
              V1.0 SHELL
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Breadcrumb component
export function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (pathnames.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="py-3 px-4 sm:px-6 lg:px-8 border-b border-gray-100 dark:border-neutral-900 bg-white dark:bg-neutral-950/20">
      <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-xs font-mono text-gray-500 dark:text-neutral-500">
        <Link to="/" className="hover:text-brand-green transition-colors">
          HOME
        </Link>
        {pathnames.map((value, index) => {
          const last = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;

          return (
            <React.Fragment key={to}>
              <span>/</span>
              {last ? (
                <span className="text-gray-900 dark:text-neutral-300 font-semibold uppercase">
                  {value.replace('-', ' ')}
                </span>
              ) : (
                <Link to={to} className="hover:text-brand-green transition-colors uppercase">
                  {value.replace('-', ' ')}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
}
