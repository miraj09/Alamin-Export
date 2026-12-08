"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { dossierSteps, ranges, site } from "@/data/content";

type FormState = {
  category: string;
  style: string;
  quantity: string;
  price: string;
  deadline: string;
  techpack: string;
  name: string;
  company: string;
  email: string;
};

const inputClass =
  "w-full border-2 border-espresso bg-white px-4 py-3 text-[15px] text-espresso placeholder:text-espresso/90";
const labelClass = "block font-mono text-[12px] font-bold tracking-[0.14em] text-forest uppercase";

/**
 * 5-step Production Dossier inquiry form.
 * v1 has no backend: submit composes a structured email to the factory.
 * To wire a real backend, replace `handleSubmit` with a POST to an API
 * route and upload the tech-pack file to storage (see AGENTS.md).
 */
export default function DossierForm() {
  const params = useSearchParams();
  const initialRange = params.get("range") ?? "";
  const initialStyle = params.get("style") ?? "";

  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<FormState>({
    category: initialRange,
    style: initialStyle,
    quantity: "",
    price: "",
    deadline: "",
    techpack: "",
    name: "",
    company: "",
    email: "",
  });

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const rangeName = useMemo(
    () => ranges.find((r) => r.slug === form.category)?.name ?? "",
    [form.category],
  );

  const validateStep = (): string => {
    if (step === 0 && !form.category) return "Please choose a category.";
    if (step === 1) {
      const q = Number(form.quantity);
      if (!form.quantity || Number.isNaN(q) || q <= 0)
        return "Please enter a quantity per style (MOQ 300 per colour).";
    }
    if (step === 4) {
      if (!form.name.trim()) return "Please add your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        return "Please add a valid email so we can reply.";
    }
    return "";
  };

  const next = () => {
    const err = validateStep();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setStep((s) => Math.min(s + 1, dossierSteps.length - 1));
  };

  const back = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  };

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Production Dossier — ${rangeName || "Knitwear"} inquiry`,
    );
    const body = encodeURIComponent(
      [
        "PRODUCTION DOSSIER — AL-AMIN EXPORT",
        "",
        `Category: ${rangeName}`,
        form.style ? `Style: ${form.style}` : "",
        `Quantity per style: ${form.quantity} pieces`,
        form.price ? `Target price: ${form.price}` : "",
        form.deadline ? `Deadline: ${form.deadline}` : "",
        form.techpack ? `Tech-pack notes: ${form.techpack}` : "",
        "",
        `Name: ${form.name}`,
        form.company ? `Company: ${form.company}` : "",
        `Email: ${form.email}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
    return `mailto:${site.email}?subject=${subject}&body=${body}`;
  }, [form, rangeName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateStep();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border-2 border-forest bg-white p-8 text-center sm:p-12">
        <p aria-hidden="true" className="text-4xl">
          ✓
        </p>
        <h3 className="mt-4 font-display text-3xl font-medium">
          Your dossier is ready.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-espresso">
          One tap sends it to {site.email} with everything filled in. We reply
          with sampling next steps — samples take about seven days from stock
          yarns.
        </p>
        <a
          href={mailtoHref}
          className="button-hover-clear mt-6 inline-block rounded-full bg-gold px-7 py-3.5 text-sm font-extrabold text-espresso"
        >
          SEND TO {site.email.toUpperCase()} →
        </a>
        <p className="mt-5 font-mono text-[12px] tracking-wide text-espresso uppercase">
          {rangeName} · {form.quantity} pcs/style
          {form.deadline ? ` · Deadline ${form.deadline}` : ""}
        </p>
      </div>
    );
  }

  const progress = ((step + 1) / dossierSteps.length) * 100;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border-2 border-espresso bg-white p-6 sm:p-9"
      aria-label="Production dossier inquiry form"
    >
      <div
        className="h-3 bg-mist"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={dossierSteps.length}
        aria-valuenow={step + 1}
        aria-label={`Step ${step + 1} of ${dossierSteps.length}: ${dossierSteps[step].label}`}
      >
        <div
          className="h-full bg-forest transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <ol className="mt-5 flex flex-wrap gap-x-5 gap-y-2" aria-label="Form steps">
        {dossierSteps.map((s, i) => (
          <li
            key={s.id}
            aria-current={i === step ? "step" : undefined}
            className={`font-mono text-[11px] font-bold tracking-[0.12em] uppercase ${
              i === step
                ? "text-forest"
                : i < step
                  ? "text-espresso"
                  : "text-espresso"
            }`}
          >
            {i < step ? "✓ " : ""}
            {i + 1}. {s.label}
          </li>
        ))}
      </ol>

      <div className="mt-7 min-h-[220px]">
        {step === 0 && (
          <fieldset>
            <legend className="text-xl font-bold">Category</legend>
            <p className="mt-1 text-sm text-espresso">{dossierSteps[0].hint}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="d-category" className={labelClass}>
                  Range
                </label>
                <select
                  id="d-category"
                  value={form.category}
                  onChange={set("category")}
                  className={`${inputClass} mt-2`}
                  required
                >
                  <option value="">Choose a range…</option>
                  {ranges.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="d-style" className={labelClass}>
                  Style (optional)
                </label>
                <input
                  id="d-style"
                  type="text"
                  value={form.style}
                  onChange={set("style")}
                  placeholder="e.g. Crewneck Sweater"
                  className={`${inputClass} mt-2`}
                />
              </div>
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <div>
            <label htmlFor="d-quantity" className="text-xl font-bold">
              Quantity per style
            </label>
            <p className="mt-1 text-sm text-espresso">{dossierSteps[1].hint}</p>
            <input
              id="d-quantity"
              type="number"
              min={1}
              inputMode="numeric"
              value={form.quantity}
              onChange={set("quantity")}
              placeholder="e.g. 1200"
              className={`${inputClass} mt-4 max-w-xs`}
              required
            />
            {Number(form.quantity) > 0 && Number(form.quantity) < 300 && (
              <p className="mt-3 text-sm text-forest">
                Below the standard 300-per-colour MOQ — still send it; small
                runs for emerging brands may be possible.
              </p>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <label htmlFor="d-price" className="text-xl font-bold">
              Target price
            </label>
            <p className="mt-1 text-sm text-espresso">{dossierSteps[2].hint}</p>
            <input
              id="d-price"
              type="text"
              value={form.price}
              onChange={set("price")}
              placeholder="e.g. USD 6–8 per piece (optional)"
              className={`${inputClass} mt-4 max-w-md`}
            />
          </div>
        )}

        {step === 3 && (
          <div>
            <label htmlFor="d-deadline" className="text-xl font-bold">
              Deadline
            </label>
            <p className="mt-1 text-sm text-espresso">{dossierSteps[3].hint}</p>
            <input
              id="d-deadline"
              type="text"
              value={form.deadline}
              onChange={set("deadline")}
              placeholder="e.g. AW season — delivery by September"
              className={`${inputClass} mt-4 max-w-md`}
            />
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 className="text-xl font-bold">Tech-pack &amp; your details</h3>
            <p className="mt-1 text-sm text-espresso">{dossierSteps[4].hint}</p>
            <div className="mt-4 grid gap-4">
              <div>
                <label htmlFor="d-techpack" className={labelClass}>
                  Tech-pack notes
                </label>
                <textarea
                  id="d-techpack"
                  value={form.techpack}
                  onChange={set("techpack")}
                  rows={3}
                  placeholder="Describe the style, or tell us you will attach the tech pack (PDF/Excel) to the email."
                  className={`${inputClass} mt-2`}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="d-name" className={labelClass}>
                    Your name
                  </label>
                  <input
                    id="d-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={set("name")}
                    className={`${inputClass} mt-2`}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="d-company" className={labelClass}>
                    Company
                  </label>
                  <input
                    id="d-company"
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={set("company")}
                    className={`${inputClass} mt-2`}
                  />
                </div>
                <div>
                  <label htmlFor="d-email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="d-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={set("email")}
                    className={`${inputClass} mt-2`}
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 border border-gold bg-gold/20 px-4 py-3 text-sm font-semibold text-espresso">
          {error}
        </p>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={back}
            className="rounded-full border-2 border-espresso px-6 py-3 text-sm font-extrabold transition-colors"
          >
            ← BACK
          </button>
        )}
        {step < dossierSteps.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="button-hover-clear rounded-full bg-espresso px-7 py-3 text-sm font-extrabold text-ivory"
          >
            CONTINUE →
          </button>
        ) : (
          <button
            type="submit"
            className="button-hover-clear rounded-full bg-gold px-7 py-3 text-sm font-extrabold text-espresso"
          >
            {site.contactCta}
          </button>
        )}
        <p className="ml-auto font-mono text-[11px] tracking-wide text-espresso uppercase">
          Step {step + 1} of {dossierSteps.length}
        </p>
      </div>
    </form>
  );
}
