
"use client";

import type { ReactNode } from "react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

interface TechnologyPageLayoutProps {
  children: ReactNode;
}

export default function TechnologyPageLayout({
  children,
}: TechnologyPageLayoutProps) {
  return (
  <div className="min-h-screen bg-[#020603] text-white selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col">
      <DashboardHeader />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        {children}
      </main>
    </div>
  );
}

