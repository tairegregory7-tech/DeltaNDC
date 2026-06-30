import React from 'react';
import { Outlet, Link, useRouteError } from 'react-router-dom';
import { motion } from 'motion/react';
import { Navbar, Footer, Breadcrumbs } from './Navigation';
import { DatabaseProvider, useDatabase } from '../context/DatabaseContext';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { AlertTriangle, Home, RotateCcw, Database, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Button } from './Primitives';

// Inner shell component to utilize useDatabase context
function RootShell() {
  const { isLoading, loadStep, loadLabel, mediaLibrary, getLogoUrl, organizations } = useDatabase();
  const org = organizations?.[0];

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-neutral-950 text-neutral-100 p-6 select-none font-sans">
        {/* Subtle background ambient lights */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 w-full max-w-xl flex flex-col items-center">
          {/* Logo / Crest Spinner */}
          <div className="relative mb-8">
            <div className="h-16 w-16 rounded-2xl bg-brand-green/10 border border-brand-green/30 flex items-center justify-center text-brand-green animate-pulse">
              <Database className="w-8 h-8 animate-spin" style={{ animationDuration: '3s' }} />
            </div>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-red"></span>
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-sm font-mono tracking-[0.2em] uppercase font-bold text-gray-400 mb-1">
            House of Oroh Web Machinist
          </h2>
          <h1 className="text-xl font-display font-extrabold text-neutral-50 tracking-tight mb-6">
            Constitutional Data Engine Handshake
          </h1>

          {/* Progress Meter bar */}
          <div className="w-full bg-neutral-900 border border-neutral-800 rounded-full h-1.5 overflow-hidden mb-4">
            <motion.div 
              className="bg-brand-green h-full"
              initial={{ width: '0%' }}
              animate={{ width: `${(loadStep / 15) * 100}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>

          {/* Progress Stats */}
          <div className="w-full flex justify-between items-center text-xs font-mono text-neutral-400 mb-8 px-1">
            <span>PIPELINE SEQUENCE</span>
            <span className="text-brand-green font-bold">
              {loadStep} / 15 COMPLETED
            </span>
          </div>

          {/* Live Virtual Terminal Console Box */}
          <div className="w-full bg-black/60 border border-neutral-800/80 rounded-xl p-5 font-mono text-left max-h-56 overflow-y-auto shadow-2xl backdrop-blur-md">
            <div className="text-[10px] text-brand-green/60 mb-3 uppercase tracking-wider border-b border-neutral-800 pb-2 flex items-center justify-between">
              <span>SYSTEM BINDING LOGS [OK]</span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-red animate-ping" />
                ACTIVE_PORT: 3000
              </span>
            </div>
            
            <div className="space-y-1.5 text-xs text-neutral-300">
              <div className="text-neutral-500 flex items-center gap-2">
                <span className="text-brand-red">▶</span> Booting Machine 01 {org?.name || 'Initiative'}...
              </div>
              
              {/* Chronological checklist outputs based on current loading sequence step */}
              {loadStep >= 1 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CSL-001:</span> organizations loaded</div>}
              {loadStep >= 2 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CSL-002:</span> states initialized</div>}
              {loadStep >= 3 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CSL-003:</span> senatorial_districts mapped</div>}
              {loadStep >= 4 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CSL-004:</span> federal_constituencies compiled</div>}
              {loadStep >= 5 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CSL-005:</span> state_constituencies registered</div>}
              {loadStep >= 6 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CSL-006:</span> lgas verified (25 items)</div>}
              {loadStep >= 7 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CSL-007:</span> electoral_wards downloaded</div>}
              {loadStep >= 8 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CSL-008:</span> active_offices certified</div>}
              {loadStep >= 9 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CSL-009:</span> educational_institutions chapters cached</div>}
              {loadStep >= 10 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CMS-001:</span> landing_content schema hydrated</div>}
              {loadStep >= 11 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CMS-002:</span> candidate_profiles list fetched</div>}
              {loadStep >= 12 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CMS-003:</span> civic_articles registry linked</div>}
              {loadStep >= 13 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CMS-004:</span> upcoming_events synced</div>}
              {loadStep >= 14 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CMS-005:</span> media_library resolved</div>}
              {loadStep >= 15 && <div className="text-neutral-400 flex items-center gap-2">✓ <span className="text-neutral-500">CMS-006:</span> user_profiles synced</div>}

              {/* Active Loading label prompt */}
              <div className="text-brand-green flex items-center gap-2 animate-pulse mt-3 font-bold border-t border-neutral-800/60 pt-2.5">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-green animate-ping" />
                {loadLabel}
              </div>
            </div>
          </div>

          {/* Secure disclaimer in page margin footer */}
          <div className="mt-12 flex items-center gap-2 text-[10px] font-mono text-neutral-600 uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Supabase RLS Handshake Securing Client Frame</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-neutral-950 text-gray-900 dark:text-neutral-100 transition-colors duration-200">
      <Navbar />
      <Breadcrumbs />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

// Root Layout (Configures Providers and main shell context)
export function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DatabaseProvider>
          <RootShell />
        </DatabaseProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

// Public Guest Layout with fade-in animations on subroutes
export function PublicLayout() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="flex-1 flex flex-col"
    >
      <Outlet />
    </motion.div>
  );
}

// Authentication Layout (centered, clean display)
export function AuthLayout() {
  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-gradient-to-b from-white to-gray-50 dark:from-neutral-950 dark:to-neutral-950/80">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <Outlet />
      </motion.div>
    </div>
  );
}

// Dashboard Layout Placeholder (Lateral admin panels ready for role-specific interfaces)
export function DashboardLayout() {
  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-screen bg-neutral-50 dark:bg-neutral-950">
      {/* Mini Sidebar */}
      <aside className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-neutral-900 bg-white dark:bg-neutral-950 px-5 py-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 px-2 mb-6">
            <span className="h-2 w-2 rounded-full bg-brand-green animate-ping" />
            <span className="text-xs font-mono text-gray-500 dark:text-neutral-400 font-bold uppercase tracking-wider">
              NDV Control Board
            </span>
          </div>
          
          <nav className="flex flex-col gap-1">
            <span className="px-2 py-1 text-[10px] font-mono font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest">
              MANAGEMENT
            </span>
            <div className="rounded-lg bg-brand-green/5 dark:bg-brand-green/10 text-brand-green px-3 py-2.5 text-xs font-bold flex items-center gap-2 border border-brand-green/10">
              <Database className="w-4 h-4" /> Live CMS Panels
            </div>
            
            <Link to="/" className="rounded-lg text-gray-600 dark:text-neutral-400 hover:bg-gray-50 dark:hover:bg-neutral-900 px-3 py-2.5 text-xs font-bold flex items-center gap-2 transition-colors">
              <Home className="w-4 h-4" /> View Landing Page
            </Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-gray-100 dark:border-neutral-900 mt-6 lg:mt-0">
          <Link to="/login" className="w-full block">
            <Button variant="outline" size="sm" className="w-full text-xs font-bold">
              Sign Out
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

// Robust Error Boundary and 404 page Layout
export function ErrorBoundaryLayout() {
  const error: any = useRouteError();
  console.error(error);

  const errorMessage = error?.statusText || error?.message || 'Unknown application error occurred';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-gray-50 dark:bg-neutral-950">
      <div className="max-w-md mx-auto p-8 rounded-2xl border border-red-100 dark:border-red-950/30 bg-white dark:bg-neutral-900 shadow-xl">
        <div className="h-12 w-12 rounded-full bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold font-display text-gray-950 dark:text-neutral-100 mb-2">
          Workspace Error Intercepted
        </h1>
        <p className="text-sm text-gray-500 dark:text-neutral-400 mb-6 leading-relaxed">
          {errorMessage}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/">
            <Button variant="primary" leftIcon={<Home className="w-4 h-4" />}>
              Go Home
            </Button>
          </Link>
          <Button variant="outline" leftIcon={<RotateCcw className="w-4 h-4" />} onClick={() => window.location.reload()}>
            Reload App
          </Button>
        </div>
      </div>
    </div>
  );
}
