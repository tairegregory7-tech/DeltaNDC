/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { RootLayout, PublicLayout, AuthLayout, DashboardLayout } from './components/Layouts';

// Pages
import Landing from './pages/Landing';
import Register from './pages/Register';
import Candidates from './pages/Candidates';
import Learn from './pages/Learn';
import Events from './pages/Events';
import Quiz from './pages/Quiz';
import Leaderboard from './pages/Leaderboard';
import About from './pages/About';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Global Root Shell Binding */}
        <Route element={<RootLayout />}>
          
          {/* Public / Guest Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/events" element={<Events />} />
            <Route path="/candidates" element={<Candidates />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/about" element={<About />} />
          </Route>

          {/* Authentication Gateway */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Role Dashboard CMS Layout */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
          </Route>

          {/* Fallback 404 Route */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Route>
      </Routes>
    </Router>
  );
}

