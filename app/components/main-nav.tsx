"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [["/", "Inicio"], ["/explore", "Explorar"], ["/weather", "Clima"], ["/planner", "Planificar con IA"]] as const;

/** Sin ruta (fallback de Suspense) se muestran los mismos enlaces sin marcar ninguno. */
export function NavLinks({ path }: { path?: string }) {
  return <>{links.map(([href, label]) => {
    const active = href === "/" ? path === "/" : path === href || path?.startsWith(`${href}/`) || (href === "/explore" && path?.startsWith("/destinations/"));
    return <Link key={href} className={href === "/" ? "nav-link max-sm:!hidden" : "nav-link"} href={href} aria-current={active ? "page" : undefined}>{label}</Link>;
  })}</>;
}

export function ActiveNavLinks() {
  return <NavLinks path={usePathname()}/>;
}
