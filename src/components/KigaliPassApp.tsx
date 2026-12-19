"use client";
import { useMemo, useState } from "react";
import { BadgeCheck, Wifi, MapPin, Plane, MessageCircle, Car, Smartphone, UserCheck, X, Printer, ChevronUp, ChevronDown, CheckCircle2, Mail } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { EXCHANGE_RATE, hubs, profiles, stays, transport, addons, flightLinks, HubId, TransportId } from "@/data/kigaliData";

type Cur = "USD" | "RWF";
const money = (usd: number, cur: Cur) =>
  cur === "USD" ? `$${usd.toLocaleString("en-US")}` : `RWF ${Math.round(usd * EXCHANGE_RATE).toLocaleString("en-US")}`;
const wa = (text?: string) => `https://wa.me/${siteConfig.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export default function KigaliPassApp() {
  const [cur, setCur] = useState<Cur>("USD");
  const [hubId, setHubId] = useState<HubId>("zaria");
  const [profile, setProfile] = useState(profiles[0]);
  const [checkIn, setCheckIn] = useState("2026-12-21");
  const [checkOut, setCheckOut] = useState("2026-12-25");
  const [arrival, setArrival] = useState("23:30");
  const [guest, setGuest] = useState("");
  const [stayId, setStayId] = useState<string | null>(null);
  const [transportId, setTransportId] = useState<TransportId>("pickup");
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const [drawer, setDrawer] = useState(false);
  const [invoice, setInvoice] = useState<string | null>(null);

  const hub = hubs.find((h) => h.id === hubId)!;
  const nights = Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000) || 1);
  const sorted = useMemo(() => [...stays].sort((a, b) => a.minutes[hubId] - b.minutes[hubId]), [hubId]);
  const stay = stays.find((s) => s.id === stayId);
  const tr = transport.find((t) => t.id === transportId)!;
  const chosenAddons = addons.filter((a) => addonIds.includes(a.id));

  const lines = [
    ...(stay ? [{ label: `${stay.name} × ${nights} night${nights > 1 ? "s" : ""}`, usd: stay.usd * nights }] : []),
    ...(tr.usd ? [{ label: tr.perDay ? `${tr.name} × ${nights} days` : tr.name, usd: tr.usd * (tr.perDay ? nights : 1) }] : []),
    ...chosenAddons.map((a) => ({ label: a.name, usd: a.usd })),
  ];
  const total = lines.reduce((s, l) => s + l.usd, 0);
  const arrivalLabel = new Date(`1970-01-01T${arrival}`).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  const summaryText = () =>
    [`KigaliPass booking ${invoice}`, `Guest: ${guest || "Guest"} (${profile})`, `Hub: ${hub.name}`, `Stay: ${checkIn} to ${checkOut} (${nights} nights)`, `Arrival: ${arrivalLabel}`,
      ...lines.map((l) => `- ${l.label}: ${money(l.usd, "USD")} / ${money(l.usd, "RWF")}`),
      `Total: ${money(total, "USD")} / ${money(total, "RWF")}`].join("\n");

  const field = "w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-gold [color-scheme:dark]";

  const Summary = () => (
    <div className="space-y-3 text-sm">
      <p className="text-xs text-white/60">{hub.short} · {nights} night{nights > 1 ? "s" : ""} · arriving {arrivalLabel}</p>
      {lines.length === 0 && <p className="text-white/60">Select a stay to start your bundle.</p>}
      {lines.map((l, i) => (
        <div key={i} className="flex justify-between gap-3"><span className="text-white/85">{l.label}</span><span className="whitespace-nowrap font-medium">{money(l.usd, cur)}</span></div>
      ))}
      <div className="flex justify-between border-t border-white/15 pt-3 text-base font-semibold">
        <span>Total</span><span className="text-right">{money(total, "USD")}<br /><span className="text-xs font-normal text-white/60">{money(total, "RWF")}</span></span>
      </div>
      <button disabled={!stay} onClick={() => { setInvoice(`KGL-2026-${Math.floor(1000 + Math.random() * 9000)}`); setDrawer(false); }}
        className="w-full rounded-lg bg-emerald py-3 font-semibold text-navy transition hover:bg-emerald-dark hover:text-white disabled:cursor-not-allowed disabled:opacity-40">
        Confirm & Generate Corporate Invoice
      </button>
    </div>
  );

  return (
    <div className="pb-24 lg:pb-0">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy text-white no-print">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="font-display text-xl font-semibold tracking-tight">Kigali<span className="text-gold">Pass</span></a>
          <nav className="hidden gap-6 text-sm text-white/80 md:flex">
            <a href="#hubs" className="hover:text-white">Destination Hubs</a>
            <a href="#bundle" className="hover:text-white">Bundle Builder</a>
            <a href="#flights" className="hover:text-white">Flight Search</a>
            <a href="#partner" className="hover:text-white">Partner With Us</a>
          </nav>
          <div className="flex items-center gap-3">
            <div role="group" aria-label="Currency" className="flex rounded-full bg-white/10 p-0.5 text-xs font-semibold">
              {(["USD", "RWF"] as Cur[]).map((c) => (
                <button key={c} onClick={() => setCur(c)} aria-pressed={cur === c}
                  className={`rounded-full px-3 py-1 ${cur === c ? "bg-gold text-white" : "text-white/70"}`}>{c === "USD" ? "USD $" : "RWF"}</button>
              ))}
            </div>
            <a href={wa()} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-emerald px-4 py-2 text-sm font-semibold text-navy hover:bg-emerald-dark hover:text-white sm:flex">
              <MessageCircle size={16} /> 24/7 Concierge WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Hero + configurator */}
      <section id="top" className="bg-navy text-white no-print">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 md:pt-16">
          <p className="mb-3 text-sm text-gold">{siteConfig.tagline}</p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight md:text-6xl">Land in Kigali Ready to Work. Everything Booked in One Place.</h1>
          <div id="hubs" className="mt-8 grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:grid-cols-2 lg:grid-cols-6">
            <label className="text-xs text-white/70 lg:col-span-2">Destination or event hub
              <select className={`${field} mt-1`} value={hubId} onChange={(e) => setHubId(e.target.value as HubId)}>
                {hubs.map((h) => <option key={h.id} value={h.id} className="text-navy">{h.name}</option>)}
              </select></label>
            <label className="text-xs text-white/70">Visitor profile
              <select className={`${field} mt-1`} value={profile} onChange={(e) => setProfile(e.target.value)}>
                {profiles.map((p) => <option key={p} className="text-navy">{p}</option>)}
              </select></label>
            <label className="text-xs text-white/70">Check-in
              <input type="date" className={`${field} mt-1`} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} /></label>
            <label className="text-xs text-white/70">Check-out
              <input type="date" min={checkIn} className={`${field} mt-1`} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} /></label>
            <label className="text-xs text-white/70">Flight arrival time
              <input type="time" className={`${field} mt-1`} value={arrival} onChange={(e) => setArrival(e.target.value)} /></label>
            <p className="text-sm text-white/80 sm:col-span-2 lg:col-span-6">
              {nights} night{nights > 1 ? "s" : ""}{Number(arrival.slice(0, 2)) >= 21 || Number(arrival.slice(0, 2)) < 5 ? " · Night arrival: we recommend a pre-booked driver" : ""}
            </p>
          </div>
        </div>
      </section>

      <main id="bundle" className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1fr_340px] no-print">
        <div className="space-y-12">
          {/* Stays */}
          <section>
            <h2 className="font-display text-2xl font-semibold">Verified stays near {hub.short}</h2>
            <p className="mt-1 text-sm text-navy/60">Closest first. Every property is physically inspected by our Kigali team.</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {sorted.map((s, i) => {
                const picked = s.id === stayId;
                return (
                  <article key={s.id} className={`overflow-hidden rounded-xl border bg-white ${picked ? "border-emerald ring-2 ring-emerald" : "border-navy/10"}`}>
                    <div className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.img} alt={s.name} className="h-44 w-full object-cover" loading="lazy" />
                      <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-xs font-semibold text-white"><BadgeCheck size={14} /> Physically Verified</span>
                      {i === 0 && <span className="absolute right-3 top-3 rounded-full bg-navy px-2.5 py-1 text-xs font-semibold text-white">Closest to hub</span>}
                    </div>
                    <div className="space-y-2 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div><h3 className="font-display text-lg font-semibold leading-snug">{s.name}</h3><p className="text-xs text-navy/60">{s.type} · {s.neighborhood}</p></div>
                        <p className="text-right font-semibold">{money(s.usd, cur)}<span className="block text-xs font-normal text-navy/60">per night</span></p>
                      </div>
                      <div className="flex flex-wrap gap-3 text-xs text-navy/70">
                        <span className="flex items-center gap-1"><MapPin size={14} className="text-gold" />{s.minutes[hubId]} mins from {hub.short}</span>
                        <span className="flex items-center gap-1"><Wifi size={14} className="text-gold" />{s.wifi}</span>
                      </div>
                      <button onClick={() => setStayId(picked ? null : s.id)}
                        className={`w-full rounded-lg py-2.5 text-sm font-semibold ${picked ? "bg-emerald text-navy" : "bg-navy text-white hover:bg-navy/90"}`}>
                        {picked ? "Selected for bundle" : "Select Stay for Bundle"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Transport */}
          <section>
            <h2 className="font-display text-2xl font-semibold">Transport and arrival essentials</h2>
            <div role="radiogroup" className="mt-5 grid gap-3 sm:grid-cols-2">
              {transport.map((t) => (
                <label key={t.id} className={`flex cursor-pointer gap-3 rounded-xl border bg-white p-4 ${transportId === t.id ? "border-emerald ring-2 ring-emerald" : "border-navy/10"}`}>
                  <input type="radio" name="transport" className="mt-1 accent-emerald" checked={transportId === t.id} onChange={() => setTransportId(t.id)} />
                  <span><span className="flex items-center gap-2 font-medium"><Car size={16} className="text-gold" />{t.name}</span>
                    <span className="block text-sm text-navy/60">{t.desc}</span>
                    <span className="mt-1 block text-sm font-semibold">{t.usd ? `${money(t.usd, cur)}${t.perDay ? "/day" : ""}` : money(0, cur)}</span></span>
                </label>
              ))}
            </div>
            <div className="mt-4 space-y-3">
              {addons.map((a) => (
                <label key={a.id} className={`flex cursor-pointer items-start gap-3 rounded-xl border bg-white p-4 ${addonIds.includes(a.id) ? "border-emerald ring-2 ring-emerald" : "border-navy/10"}`}>
                  <input type="checkbox" className="mt-1 accent-emerald" checked={addonIds.includes(a.id)}
                    onChange={() => setAddonIds((p) => (p.includes(a.id) ? p.filter((x) => x !== a.id) : [...p, a.id]))} />
                  <span className="flex-1"><span className="flex items-center gap-2 font-medium">{a.id === "sim" ? <Smartphone size={16} className="text-gold" /> : <UserCheck size={16} className="text-gold" />}{a.name}</span>
                    <span className="text-sm text-navy/60">{a.desc}</span></span>
                  <span className="font-semibold">{money(a.usd, cur)}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Flights */}
          <section id="flights" className="rounded-2xl bg-navy p-6 text-white">
            <h2 className="flex items-center gap-2 font-display text-2xl font-semibold"><Plane size={22} className="text-gold" /> Flights into Kigali (KGL)</h2>
            <p className="mt-1 text-sm text-white/70">Compare fares on our partner sites, then come back to build the rest of your trip.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {flightLinks.map((f) => <a key={f.name} href={f.url} target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium hover:bg-white/10">Search on {f.name}</a>)}
            </div>
          </section>
        </div>

        {/* Sticky summary (desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 rounded-2xl bg-navy p-5 text-white shadow-xl">
            <h2 className="mb-3 font-display text-xl font-semibold">Your trip bundle</h2>
            <Summary />
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer id="partner" className="bg-navy text-white no-print">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 md:grid-cols-3">
          <div><p className="font-display text-xl font-semibold">Kigali<span className="text-gold">Pass</span></p><p className="mt-2 text-sm text-white/70">{siteConfig.tagline}</p></div>
          <div className="text-sm text-white/80"><p>{siteConfig.office}</p><p className="mt-1 flex items-center gap-2"><Mail size={14} />{siteConfig.supportEmail}</p></div>
          <div><p className="text-sm text-white/80">Own or run a verified hotel, apartment or fleet?</p>
            <a href={`mailto:${siteConfig.partnerEmail}`} className="mt-2 inline-block rounded-lg bg-gold px-4 py-2 text-sm font-semibold hover:opacity-90">Partner with KigaliPass</a></div>
        </div>
      </footer>

      {/* Mobile drawer */}
      <div className="fixed inset-x-0 bottom-0 z-40 rounded-t-2xl bg-navy text-white shadow-2xl lg:hidden no-print">
        <button onClick={() => setDrawer(!drawer)} className="flex w-full items-center justify-between px-4 py-3" aria-expanded={drawer}>
          <span className="font-semibold">Trip bundle · {money(total, cur)}</span>{drawer ? <ChevronDown /> : <ChevronUp />}
        </button>
        {drawer && <div className="max-h-[60vh] overflow-y-auto px-4 pb-5"><Summary /></div>}
      </div>

      {/* Invoice modal */}
      {invoice && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-navy/80 p-4">
          <div id="invoice" className="my-6 w-full max-w-2xl rounded-2xl bg-white p-6 text-navy shadow-2xl md:p-8">
            <div className="flex items-start justify-between">
              <div><p className="font-display text-2xl font-semibold">Kigali<span className="text-gold">Pass</span></p><p className="text-xs text-navy/60">Unified Corporate Receipt & Itinerary</p></div>
              <button onClick={() => setInvoice(null)} aria-label="Close" className="no-print rounded-full p-1 hover:bg-navy/10"><X /></button>
            </div>
            <div className="mt-4 flex items-center gap-2 text-emerald-dark"><CheckCircle2 size={18} /><span className="font-semibold">Booking confirmed · {invoice}</span></div>
            <label className="no-print mt-4 block text-xs text-navy/60">Guest or company name (for reimbursement)
              <input value={guest} onChange={(e) => setGuest(e.target.value)} placeholder="e.g. Amina Okafor, ACME NGO" className="mt-1 w-full rounded-lg border border-navy/20 px-3 py-2 text-sm text-navy" /></label>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div><dt className="text-navy/60">Guest</dt><dd className="font-medium">{guest || "Guest name pending"} ({profile})</dd></div>
              <div><dt className="text-navy/60">Event hub</dt><dd className="font-medium">{hub.name}</dd></div>
              <div><dt className="text-navy/60">Dates</dt><dd className="font-medium">{checkIn} to {checkOut} ({nights} nights)</dd></div>
              <div><dt className="text-navy/60">Flight arrival</dt><dd className="font-medium">{arrivalLabel} at KGL</dd></div>
            </dl>
            <table className="mt-5 w-full text-sm">
              <tbody>
                {lines.map((l, i) => (
                  <tr key={i} className="border-b border-navy/10"><td className="py-2 pr-3">{l.label}</td><td className="py-2 text-right">{money(l.usd, "USD")}</td><td className="py-2 pl-3 text-right text-navy/60">{money(l.usd, "RWF")}</td></tr>
                ))}
                <tr className="font-semibold"><td className="py-3">Total</td><td className="py-3 text-right">{money(total, "USD")}</td><td className="py-3 pl-3 text-right">{money(total, "RWF")}</td></tr>
              </tbody>
            </table>
            <p className="mt-1 text-xs text-navy/50">Rate: 1 USD = {EXCHANGE_RATE.toLocaleString()} RWF. Single combined receipt for company or NGO reimbursement.</p>
            <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => window.print()} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-navy py-3 font-semibold text-white"><Printer size={16} /> Print / Save PDF Invoice</button>
              <a href={wa(summaryText())} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald py-3 font-semibold text-navy hover:bg-emerald-dark hover:text-white"><MessageCircle size={16} /> Send Itinerary to WhatsApp Concierge</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
