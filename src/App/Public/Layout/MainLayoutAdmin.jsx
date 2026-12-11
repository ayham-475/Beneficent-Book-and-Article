import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../../pages/Admin/Dashboard/Sidebar';
import TopHeaderAdmin from './TopHeaderAdmin';

const AdminLayout = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F6F4] text-[#1C1917] flex" dir="rtl">
      <Sidebar isMobileOpen={mobileSidebarOpen} setIsMobileOpen={setMobileSidebarOpen} />

      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <TopHeaderAdmin onOpenSidebar={() => setMobileSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
