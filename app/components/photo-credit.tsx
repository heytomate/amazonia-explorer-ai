import type { Photo } from "../../lib/photos";

const link = "inline-block py-1 underline underline-offset-4";

export function PhotoCredit({ photo, className = "", element: Element = "figcaption" }: { photo: Photo; className?: string; element?: "figcaption" | "p" }) {
  return <Element className={`data px-3 py-1 text-xs leading-relaxed ${className}`}>
    <a className={link} href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">Foto: {photo.credit}</a>{" · "}
    {photo.licenseUrl ? <a className={link} href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a> : photo.license}
    {" · adaptada"}
  </Element>;
}
