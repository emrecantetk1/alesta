"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  dates: z.string().optional(),
  message: z.string().min(10),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const t = useTranslations("contact.form");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors duration-200 focus:ring-2 focus:ring-ocean/30 ${
      hasError
        ? "border-red-300 bg-red-50"
        : "border-gray-200 bg-white focus:border-ocean"
    }`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h2 className="text-2xl font-display font-semibold text-navy mb-6">
        {t("title")}
      </h2>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <input
            {...register("name")}
            placeholder={t("name")}
            className={inputClass(!!errors.name)}
          />
        </div>
        <div>
          <input
            {...register("email")}
            type="email"
            placeholder={t("email")}
            className={inputClass(!!errors.email)}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <input
          {...register("phone")}
          placeholder={t("phone")}
          className={inputClass()}
        />
        <input
          {...register("dates")}
          placeholder={t("dates")}
          className={inputClass()}
        />
      </div>

      <textarea
        {...register("message")}
        placeholder={t("message")}
        rows={4}
        className={`${inputClass(!!errors.message)} resize-none`}
      />

      {status === "success" && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-xl">
          {t("success")}
        </div>
      )}
      {status === "error" && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
          {t("error")}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-ocean hover:bg-navy disabled:bg-gray-300 text-white font-semibold py-3.5 rounded-xl transition-colors duration-200"
      >
        {status === "loading" ? t("sending") : t("send")}
      </button>
    </form>
  );
}
