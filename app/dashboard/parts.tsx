import Link from "next/link";

export function Title({ children }: { children: string }) {
  return <h1 className="section-title border-b-4 border-primary pb-3 text-primary">{children}</h1>;
}
export function Empty({ text, href, action }: { text: string; href: string; action: string }) {
  return <div className="border-b border-border py-8"><p className="text-lg">{text}</p><Link href={href} className="cta mt-5">{action} <span aria-hidden="true">↗</span></Link></div>;
}
export function LoadError() {
  return <p role="alert" className="mt-5 border-l-4 border-danger pl-3 font-medium text-danger">✕ No pudimos cargar tus datos. Recarga la página para reintentar.</p>;
}
export const formatDate = (iso: string) => new Intl.DateTimeFormat("es-PE", { dateStyle: "medium", timeZone: "America/Lima" }).format(new Date(iso));
