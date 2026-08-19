"use client";

import { AlertCircle, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  consent: false,
  company: ""
};

const fieldClassName =
  "focus-ring min-h-12 w-full rounded-[3px] border border-ink/20 bg-warm px-4 text-ink placeholder:text-ink/35 hover:border-ink/40";

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [state, setState] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });

      const payload = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (response.ok) {
        setValues(initialValues);
        setState("success");
        setFeedback(payload?.message ?? "Votre demande a bien été reçue.");
        return;
      }

      setState("error");
      setFeedback(payload?.message ?? "Impossible d'envoyer la demande pour le moment.");
    } catch {
      setState("error");
      setFeedback("La connexion a échoué. Vérifiez votre accès internet puis réessayez.");
    }
  }

  return (
    <form
      className="grid gap-5 border border-ink/15 bg-ivory p-5 sm:p-8"
      onSubmit={handleSubmit}
      noValidate={false}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Nom <span aria-hidden="true" className="text-burgundy">*</span></span>
          <input
            className={fieldClassName}
            name="name"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            value={values.name}
            onChange={(event) => setValues({ ...values, name: event.target.value })}
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">E-mail <span aria-hidden="true" className="text-burgundy">*</span></span>
          <input
            className={fieldClassName}
            name="email"
            required
            type="email"
            maxLength={200}
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(event) => setValues({ ...values, email: event.target.value })}
          />
        </label>
      </div>
      <label className="grid gap-2">
        <span className="text-sm font-semibold">Objet de la demande <span aria-hidden="true" className="text-burgundy">*</span></span>
        <select
          className={fieldClassName}
          name="subject"
          required
          value={values.subject}
          onChange={(event) => setValues({ ...values, subject: event.target.value })}
        >
          <option value="" disabled>Sélectionnez un objet</option>
          <option value="Formation en entreprise">Formation en entreprise</option>
          <option value="Accompagnement individuel">Accompagnement individuel</option>
          <option value="Atelier collectif">Atelier collectif</option>
          <option value="Demande de devis">Demande de devis</option>
          <option value="Autre demande">Autre demande</option>
        </select>
      </label>
      <label className="grid gap-2">
        <span className="flex items-center justify-between gap-3 text-sm font-semibold">
          Message <span className="font-normal text-ink/65">{values.message.length}/4000</span>
        </span>
        <textarea
          className={`${fieldClassName} min-h-44 resize-y py-3`}
          name="message"
          required
          minLength={10}
          maxLength={4000}
          placeholder="Présentez votre public, votre objectif, le format et la période envisagée."
          value={values.message}
          onChange={(event) => setValues({ ...values, message: event.target.value })}
        />
      </label>
      <div className="sr-only" aria-hidden="true">
        <label>
          Entreprise
          <input
            autoComplete="off"
            name="company"
            tabIndex={-1}
            value={values.company}
            onChange={(event) => setValues({ ...values, company: event.target.value })}
          />
        </label>
      </div>
      <label className="flex items-start gap-3 text-sm leading-6 text-ink/70">
        <input
          required
          type="checkbox"
          name="consent"
          className="mt-1 size-4 shrink-0 accent-burgundy"
          checked={values.consent}
          onChange={(event) => setValues({ ...values, consent: event.target.checked })}
        />
        <span>
          J'accepte que mes données soient utilisées pour répondre à ma demande, conformément à la{" "}
          <Link href="/politique-confidentialite" className="font-semibold text-burgundy underline underline-offset-2">
            politique de confidentialité
          </Link>.
        </span>
      </label>
      <div className="flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink/65"><span aria-hidden="true">*</span> Champs obligatoires</p>
        <button
          className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-burgundy px-6 font-semibold text-white transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={state === "submitting"}
        >
          {state === "submitting" ? (
            <LoaderCircle aria-hidden="true" className="animate-spin" size={18} />
          ) : (
            <Send aria-hidden="true" size={18} />
          )}
          {state === "submitting" ? "Envoi en cours" : "Envoyer la demande"}
        </button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        {feedback ? (
          <div
            className={`flex gap-3 border px-4 py-3 text-sm leading-6 ${
              state === "success"
                ? "border-sage/30 bg-mist text-ink"
                : "border-burgundy/30 bg-burgundy/5 text-burgundy"
            }`}
            role={state === "error" ? "alert" : "status"}
          >
            {state === "success" ? (
              <CheckCircle2 aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
            ) : (
              <AlertCircle aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
            )}
            <p>{feedback}</p>
          </div>
        ) : null}
      </div>
    </form>
  );
}
