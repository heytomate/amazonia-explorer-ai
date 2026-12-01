"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [["/dashboard", "Resumen"], ["/dashboard/trips", "Itinerarios"], ["/dashboard/favorites", "Favoritos"], ["/dashboard/profile", "Perfil"]];

export function DashboardNav() {
  const path = usePathname();
  return <nav aria-label="Mi espacio">
    <ul className="card grid grid-cols-2 gap-1 p-2 lg:grid-cols-1">
      {links.map(([href, label]) => <li key={href}><Link href={href} aria-current={path === href ? "page" : undefined} className={`rounded-ui flex min-h-12 items-center px-4 font-semibold ${path === href ? "bg-accent text-accent-foreground" : "hover:bg-[#e2edfd]"}`}>{label}</Link></li>)}
    </ul>
  </nav>;
}
