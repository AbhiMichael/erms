import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";

import Dashboard from "./pages/Dashboard";
import Customers from './pages/Customers';
import Inventory from './pages/Inventory';
import Rentals from './pages/Rentals';
import Invoices from './pages/Invoices';
import Accounting from './pages/Accounting';
import Reports from './pages/Reports';
import SettingsPage from './pages/Settings';
import Vendors from './pages/Vendors';
import Expenses from './pages/Expenses';
import Bills from './pages/Bills';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="flex min-h-screen bg-[#F8FAFC]">
        
        <Sidebar
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />

        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
          
          <Topbar onMenuClick={() => setIsSidebarOpen(true)} />

          <main className="flex-1 overflow-y-auto p-4">
            <Routes>

              <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
              />

              <Route
                path="/dashboard"
                element={<Dashboard />}
              />

              <Route
                path="/customers"
                element={<Customers />}
              />

              <Route
                path="/inventory"
                element={<Inventory />}
              />

              <Route
                path="/rentals"
                element={<Rentals />}
              />

              <Route
                path="/invoices & billing"
                element={<Invoices />}
              />

              <Route
                path="/accounting"
                element={<Accounting />}
              />

              <Route
                path="/reports"
                element={<Reports />}
              />

              <Route
                path="/vendors"
                element={<Vendors />}
              />

              <Route
                path="/expenses"
                element={<Expenses />}
              />

              <Route
                path="/bills"
                element={<Bills />}
              />

              <Route
                path="/settings"
                element={<SettingsPage />}
              />

              <Route
                path="*"
                element={<Navigate to="/dashboard" replace />}
              />

            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;