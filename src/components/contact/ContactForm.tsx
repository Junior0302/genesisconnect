"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useSoundContext } from "@/context/SoundContext";
import { FIELD_LIMITS } from "@/lib/contactFields";
import { trackLeadConversion } from "@/lib/analytics";
import { Link } from "@/i18n/routing";

type FormState = {
  name: string;
  email: string;
  company: string;
  budget: string;
  projectType: string;
  message: string;
  gotcha: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  budget: "",
  projectType: "",
  message: "",
  gotcha: "",
};

export default function ContactForm() {
  const t = useTranslations("ContactPage.Form");
  const { playSound } = useSoundContext();
  const startedAtRef = useRef(Date.now());
  const [values, setValues] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const projectOptions = useMemo(
    () => [
      { value: "website", label: t("project.website") },
      { value: "platform", label: t("project.platform") },
      { value: "exp3d", label: t("project.exp3d") },
      { value: "redesign", label: t("project.redesign") },
      { value: "other", label: t("project.other") },
    ],
    [t]
  );

  const budgetOptions = useMemo(
    () => [
      { value: "10-25", label: t("budget.range1") },
      { value: "25-50", label: t("budget.range2") },
      { value: "50-100", label: t("budget.range3") },
      { value: "100+", label: t("budget.range4") },
      { value: "tbd", label: t("budget.tbd") },
    ],
    [t]
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          name: values.name.trim().slice(0, FIELD_LIMITS.name),
          email: values.email.trim().slice(0, FIELD_LIMITS.email),
          company: values.company.trim().slice(0, FIELD_LIMITS.company),
          budget: values.budget,
          projectType: values.projectType,
          message: values.message.trim().slice(0, FIELD_LIMITS.message),
          startedAt: startedAtRef.current,
          _gotcha: values.gotcha,
        }),
      });

      const result = (await response.json().catch(() => null)) as { ok?: boolean } | null;
      if (!response.ok || !result?.ok) {
        throw new Error("send_failed");
      }

      setStatus("success");
      setValues(initialState);
      startedAtRef.current = Date.now();
      trackLeadConversion();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[32px] border border-[#D4AF37]/25 bg-[#D4AF37]/8 p-8 md:p-10">
        <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
          {t("successLabel")}
        </p>
        <p className="text-2xl font-serif text-[#FAF9F6] md:text-3xl">{t("successTitle")}</p>
        <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-[#FAF9F6]/68">
          {t("successText")}
        </p>
      </div>
    );
  }

  const fieldClass =
    "w-full rounded-2xl border border-[#FAF9F6]/12 bg-[#2A1C15]/60 px-5 py-4 text-sm text-[#FAF9F6] outline-none transition-colors placeholder:text-[#FAF9F6]/32 focus:border-[#D4AF37]/50";

  return (
    <form
      onSubmit={handleSubmit}
      autoComplete="on"
      noValidate={false}
      className="relative rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710]/55 p-8 md:p-10"
    >
      <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">{t("eyebrow")}</p>
      <h2 className="mb-8 text-2xl font-serif text-[#FAF9F6] md:text-3xl">{t("title")}</h2>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6]/45">{t("name")}</span>
          <input
            required
            name="name"
            autoComplete="name"
            maxLength={FIELD_LIMITS.name}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6]/45">{t("email")}</span>
          <input
            required
            type="email"
            name="email"
            inputMode="email"
            autoComplete="email"
            maxLength={FIELD_LIMITS.email}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6]/45">{t("company")}</span>
          <input
            name="company"
            autoComplete="organization"
            maxLength={FIELD_LIMITS.company}
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6]/45">{t("projectType")}</span>
          <select
            required
            name="projectType"
            value={values.projectType}
            onChange={(event) => update("projectType", event.target.value)}
            className={fieldClass}
          >
            <option value="">{t("project.placeholder")}</option>
            {projectOptions.map((option) => (
              <option key={option.value} value={option.value} className="text-[#2A1C15]">
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 md:col-span-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6]/45">{t("budgetLabel")}</span>
          <select
            required
            name="budget"
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
            className={fieldClass}
          >
            <option value="">{t("budget.placeholder")}</option>
            {budgetOptions.map((option) => (
              <option key={option.value} value={option.value} className="text-[#2A1C15]">
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 flex flex-col gap-2">
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6]/45">{t("message")}</span>
        <textarea
          required
          minLength={8}
          maxLength={FIELD_LIMITS.message}
          name="message"
          rows={6}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          className={`${fieldClass} resize-none`}
        />
      </label>

      <input
        tabIndex={-1}
        autoComplete="off"
        name="_gotcha"
        value={values.gotcha}
        onChange={(event) => update("gotcha", event.target.value)}
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      {status === "error" ? (
        <p className="mt-5 text-sm leading-relaxed text-[#E8B4B4]">{t("error")}</p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#FAF9F6]/30 px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#FAF9F6] transition-all duration-500 hover:bg-[#FAF9F6] hover:text-[#2A1C15] disabled:cursor-wait disabled:opacity-60"
        onMouseEnter={() => playSound("focus_grain")}
      >
        {status === "sending" ? t("sending") : t("submit")}
      </button>
      <p className="mt-5 max-w-xl text-[11px] leading-6 tracking-[0.04em] text-[#FAF9F6]/40">
        {t("privacyNote")}{" "}
        <Link href="/privacy" className="underline decoration-[#FAF9F6]/20 underline-offset-4 hover:text-[#FAF9F6]/70">
          {t("privacyNoteLink")}
        </Link>
      </p>
    </form>
  );
}
