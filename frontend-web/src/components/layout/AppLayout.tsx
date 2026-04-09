'use client';

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppLayout({
  children,
  breadcrumbs
}: {
  children: React.ReactNode;
  breadcrumbs?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-gray-800 font-sans">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 w-full ml-64 bg-[#f8fafc]">
          {breadcrumbs && (
            <div className="px-10 pt-6">
              {breadcrumbs}
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
