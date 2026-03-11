"use client";

export function ContactForm({
  compact = false,
  title = "Tell us about your project",
}: {
  compact?: boolean;
  title?: string;
}) {
  return (
    <form className="card-premium rounded-[28px] p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-[#94A3B8]">
            Use this layout with your preferred form backend, Formspree, Resend, or a custom API route.
          </p>
        </div>
      </div>
      <div className={`mt-6 grid gap-4 ${compact ? "md:grid-cols-2" : "md:grid-cols-2"}`}>
        <label className="space-y-2">
          <span className="text-sm font-medium text-white">Name</span>
          <input
            type="text"
            placeholder="Your full name"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[#C3FF3A]/40 focus:bg-white/8"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium text-white">Email</span>
          <input
            type="email"
            placeholder="you@company.com"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[#C3FF3A]/40 focus:bg-white/8"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium text-white">Company</span>
          <input
            type="text"
            placeholder="Your business name"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[#C3FF3A]/40 focus:bg-white/8"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium text-white">Budget / Package</span>
          <select className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[#C3FF3A]/40 focus:bg-white/8">
            <option>Starter Website</option>
            <option>Business Website</option>
            <option>Pro Website</option>
            <option>Monthly Maintenance</option>
            <option>Custom Project</option>
          </select>
        </label>
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-medium text-white">Project details</span>
          <textarea
            rows={compact ? 4 : 6}
            placeholder="Tell us what you need, your timeline, and any relevant goals."
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[#C3FF3A]/40 focus:bg-white/8"
          />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#94A3B8]">Typical reply time: within 1–2 business days.</p>
        <button type="submit" className="btn-primary">
          Send Inquiry
        </button>
      </div>
    </form>
  );
}
