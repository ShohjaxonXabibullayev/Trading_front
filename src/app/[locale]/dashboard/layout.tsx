import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { DashboardTopbar } from '@/components/dashboard/DashboardTopbar';
import { ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex antialiased overflow-x-hidden selection:bg-tertiary selection:text-surface-dim">
      <DashboardSidebar />
      
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <DashboardTopbar />
        
        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-8 flex flex-col gap-8 bg-surface">
          {children}
        </main>
      </div>
    </div>
  );
}
