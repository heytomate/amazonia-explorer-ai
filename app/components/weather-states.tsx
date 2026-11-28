export function WeatherLoading() {
  return <div role="status" className="min-h-64 border-y border-border py-8"><p className="eyebrow text-muted-foreground">Consultando pronóstico…</p></div>;
}
export function WeatherError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return <div role="alert" className="border-y-2 border-danger py-6">
    <p className="font-semibold text-danger"><span aria-hidden="true">✕ </span>Error: {message}</p>
    <p className="mt-2 text-sm text-muted-foreground">No mostramos cifras sin una respuesta válida de la fuente.</p>
    <button type="button" onClick={onRetry} className="cta mt-5">Reintentar</button>
  </div>;
}
