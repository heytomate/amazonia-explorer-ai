import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardNav } from "./nav";

export const metadata: Metadata = { title: "Mi espacio | Amazonía Explorer AI", robots: { index: false } };

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return <main id="main" className="shell flex-1 py-8 md:py-12">
    <div className="swiss-grid items-start">
      <div className="dashboard-side"><Suspense><DashboardNav/></Suspense></div>
      <div className="card dashboard-content !overflow-visible p-5 md:p-8"><Suspense fallback={<p role="status" className="eyebrow py-8">Cargando tu espacio…</p>}>{children}</Suspense></div>
    </div>
  </main>;
}
