"use client";

export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return <main id="main" className="shell flex-1 py-16 text-center"><div role="alert"><p className="eyebrow text-danger">Error</p><h1 className="section-title mt-4">Algo salió mal.</h1><p className="mt-4">No pudimos mostrar esta página.</p></div><button type="button" onClick={() => retry()} className="cta mt-6">Reintentar</button></main>;
}
