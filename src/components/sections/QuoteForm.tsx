"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { services, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  preferredDate: z.string().optional(),
  address: z.string().optional(),
  message: z.string().min(5, "Please tell us a bit about what you need"),
});

type FormData = z.infer<typeof schema>;

export function QuoteForm({ compact = false, defaultService = "" }: { compact?: boolean; defaultService?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", email: "", service: defaultService, preferredDate: "", address: "", message: "" },
  });

  const selectedService = watch("service");

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    setServerMsg("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");
      setStatus("success");
      setServerMsg(json.message || "Thank you! We'll get back to you soon.");
      reset({ name: "", phone: "", email: "", service: defaultService, preferredDate: "", address: "", message: "" });
    } catch (e: unknown) {
      setStatus("error");
      setServerMsg(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  };

  const whatsappMsg = encodeURIComponent(
    `Hi Crystal Touch Cleaning Services, I would like to request a quote for ${selectedService || "a cleaning service"}.`
  );

  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-foreground placeholder:text-muted/60 outline-none transition-all focus:border-brand focus:ring-4 focus:ring-brand/10";
  const labelBase = "block text-sm font-medium text-foreground mb-1.5";

  return (
    <div className={cn("rounded-3xl bg-white border border-line shadow-[0_10px_40px_rgba(18,32,26,0.06)]", compact ? "p-6 sm:p-7" : "p-7 sm:p-10")}>
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand mb-2">Free Quote</p>
        <h3 className={cn("font-display text-foreground tracking-tight", compact ? "text-2xl" : "text-3xl")}>Get a sparkling clean quote</h3>
        <p className="mt-2 text-sm text-muted">Fill in your details and we’ll get back to you promptly. No upfront payment required.</p>
      </div>

      {status === "success" && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Request received!</p>
            <p className="text-sm text-emerald-700 mt-0.5">{serverMsg}</p>
          </div>
        </div>
      )}
      {status === "error" && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl bg-red-50 border border-red-100 p-4 text-red-800">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Could not send request</p>
            <p className="text-sm text-red-700 mt-0.5">{serverMsg}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className={labelBase}>Full name *</label>
            <input id="name" {...register("name")} className={cn(inputBase, errors.name ? "border-red-300" : "border-line")} placeholder="Your name" autoComplete="name" />
            {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="phone" className={labelBase}>Phone number *</label>
            <input id="phone" {...register("phone")} className={cn(inputBase, errors.phone ? "border-red-300" : "border-line")} placeholder="+60..." autoComplete="tel" />
            {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className={labelBase}>Email (optional)</label>
            <input id="email" type="email" {...register("email")} className={cn(inputBase, errors.email ? "border-red-300" : "border-line")} placeholder="you@example.com" autoComplete="email" />
            {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="service" className={labelBase}>Service needed *</label>
            <select id="service" {...register("service")} className={cn(inputBase, errors.service ? "border-red-300" : "border-line", "bg-white")}>
              <option value="">Select a service</option>
              {services.map((s) => (
                <option key={s.slug} value={s.name}>{s.name}</option>
              ))}
              <option value="Other">Other / Not sure</option>
            </select>
            {errors.service && <p className="mt-1.5 text-xs text-red-600">{errors.service.message}</p>}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="preferredDate" className={labelBase}>Preferred date (optional)</label>
            <input id="preferredDate" type="date" {...register("preferredDate")} className={cn(inputBase, "border-line")} />
          </div>
          <div>
            <label htmlFor="address" className={labelBase}>Area / Address (optional)</label>
            <input id="address" {...register("address")} className={cn(inputBase, "border-line")} placeholder="e.g. Mont Kiara, KL" autoComplete="street-address" />
          </div>
        </div>

        <div>
          <label htmlFor="message" className={labelBase}>Tell us about your space *</label>
          <textarea id="message" {...register("message")} rows={4} className={cn(inputBase, errors.message ? "border-red-300" : "border-line", "resize-y min-h-[110px]")} placeholder="e.g. 2-bedroom condo, need deep cleaning for kitchen and bathrooms..." />
          {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message.message}</p>}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(15,138,95,0.28)] hover:bg-brand-dark transition-all disabled:opacity-70 disabled:pointer-events-none"
          >
            {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {status === "loading" ? "Sending..." : "Request Free Quote"}
          </button>
          <a
            href={`${siteConfig.whatsapp}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-brand/25 bg-brand-soft/40 px-8 py-4 text-sm font-semibold text-brand-dark hover:bg-brand-soft transition-colors"
          >
            Or WhatsApp Us
          </a>
        </div>
        <p className="text-xs text-muted">By submitting, you agree to be contacted by Crystal Touch Cleaning Services about your enquiry.</p>
      </form>
    </div>
  );
}
