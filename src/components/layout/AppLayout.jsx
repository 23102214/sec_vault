import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from '../common/Header';
import { Footer } from './Footer';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { CommandPalette } from '../common/CommandPalette';
import { useCommandPalette } from '../../hooks/useCommandPalette';

export function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { isOpen: commandPaletteOpen, openPalette, closePalette } = useCommandPalette();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 flex flex-col font-sans">
      {/* Sidebar */}
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'md:ml-20' : 'md:ml-64'
        }`}
      >
        {/* Header */}
        <Header onOpenCommandPalette={openPalette} />

        {/* Dynamic Route View */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          <Breadcrumbs />
          <Outlet />
        </main>

        {/* Enterprise Footer */}
        <Footer />
      </div>

      {/* Cmd + K Command Palette */}
      <CommandPalette isOpen={commandPaletteOpen} onClose={closePalette} />
    </div>
  );
}
