/** Solo permite rutas internas, para evitar redirecciones abiertas desde ?next=. */
export function safeNextPath(value: unknown, fallback = "/dashboard") {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || /[\\\u0000-\u001f]/.test(value)) return fallback;
  const url = new URL(value, "http://interno.invalid");
  return url.origin === "http://interno.invalid" ? `${url.pathname}${url.search}` : fallback;
}
