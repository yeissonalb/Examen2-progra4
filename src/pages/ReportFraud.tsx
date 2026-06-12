import { useState } from "react";
import type { FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { createFraudReport } from "@/services/fraudApi";

type FormState = {
  impostorDetails: string;
  contactInfo: string;
  comments: string;
};

const initialForm: FormState = {
  impostorDetails: "",
  contactInfo: "",
  comments: "",
};

const ReportFraud = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.impostorDetails.trim() || !form.contactInfo.trim()) {
      setError("Complete los detalles del impostor y la informacion de contacto.");
      return;
    }

    try {
      setIsSubmitting(true);

      await createFraudReport({
        impostorDetails: form.impostorDetails,
        contactInfo: form.contactInfo,
        comments: form.comments,
      });

      setSuccess("Reporte enviado correctamente. Gracias por la informacion.");
      setForm(initialForm);
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : "No se pudo enviar el reporte.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main id="main-content" className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <section className="container mx-auto max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="rounded-lg border border-border bg-card p-6 shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                LabCIBE-UNA
              </p>
              <h1 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
                Reportar fraude
              </h1>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Registre intentos de fraude, suplantacion o contactos sospechosos.
                La informacion sera enviada al API y almacenada en PostgreSQL.
              </p>
              <div className="mt-6 rounded-lg bg-muted p-4 text-sm text-muted-foreground">
                Los campos marcados con asterisco son obligatorios. Incluya datos
                concretos para facilitar la revision del caso.
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-border bg-card p-6 shadow-medium"
            >
              <div className="space-y-5">
                <label className="block">
                  <span className="text-sm font-semibold text-foreground">
                    Detalles del impostor *
                  </span>
                  <textarea
                    value={form.impostorDetails}
                    onChange={(event) =>
                      updateField("impostorDetails", event.target.value)
                    }
                    className="mt-2 min-h-32 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Nombre, perfil, pagina, empresa falsa o descripcion del impostor"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-foreground">
                    Numero, correo o usuario desde el que contacto *
                  </span>
                  <input
                    value={form.contactInfo}
                    onChange={(event) =>
                      updateField("contactInfo", event.target.value)
                    }
                    className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="+506 8888-8888, correo@dominio.com o @usuario"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-foreground">
                    Comentarios del caso
                  </span>
                  <textarea
                    value={form.comments}
                    onChange={(event) => updateField("comments", event.target.value)}
                    className="mt-2 min-h-28 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Monto solicitado, medio usado, fecha aproximada o cualquier detalle adicional"
                  />
                </label>

                {error && (
                  <div className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {success && (
                  <div className="flex items-start gap-3 rounded-lg border border-green-600/30 bg-green-50 p-4 text-sm text-green-800">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                    <span>{success}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Enviando
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Enviar reporte
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ReportFraud;
