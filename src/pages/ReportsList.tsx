import { useEffect, useState } from "react";
import { AlertCircle, Loader2, RefreshCw } from "lucide-react";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { getFraudReports } from "@/services/fraudApi";
import type { FraudReport } from "@/services/fraudApi";

const ReportsList = () => {
  const [reports, setReports] = useState<FraudReport[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadReports = async () => {
    try {
      setIsLoading(true);
      setError("");

      const data = await getFraudReports();
      setReports(data);
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : "No se pudieron cargar los reportes.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadReports();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main id="main-content" className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <section className="container mx-auto max-w-6xl">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Administracion
              </p>
              <h1 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                Reportes registrados
              </h1>
            </div>

            <button
              type="button"
              onClick={() => void loadReports()}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-2 font-semibold text-foreground shadow-sm transition hover:bg-muted"
            >
              <RefreshCw className="h-4 w-4" />
              Actualizar
            </button>
          </div>

          <div className="rounded-lg border border-border bg-card shadow-soft">
            {isLoading && (
              <div className="flex items-center justify-center gap-3 p-10 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                Cargando reportes
              </div>
            )}

            {!isLoading && error && (
              <div className="m-6 flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {!isLoading && !error && reports.length === 0 && (
              <div className="p-10 text-center text-muted-foreground">
                Aun no hay reportes registrados.
              </div>
            )}

            {!isLoading && !error && reports.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-muted/60 text-foreground">
                    <tr>
                      <th className="px-4 py-3 font-semibold">ID</th>
                      <th className="px-4 py-3 font-semibold">Impostor</th>
                      <th className="px-4 py-3 font-semibold">Contacto</th>
                      <th className="px-4 py-3 font-semibold">Comentarios</th>
                      <th className="px-4 py-3 font-semibold">Fecha</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.map((report) => (
                      <tr key={report.id} className="border-t border-border">
                        <td className="px-4 py-4 align-top font-medium">
                          {report.id}
                        </td>
                        <td className="max-w-xs px-4 py-4 align-top">
                          {report.impostorDetails}
                        </td>
                        <td className="px-4 py-4 align-top">
                          {report.contactInfo}
                        </td>
                        <td className="max-w-sm px-4 py-4 align-top">
                          {report.comments || "Sin comentarios"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 align-top">
                          {new Date(report.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ReportsList;
