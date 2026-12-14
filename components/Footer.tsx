import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { nav, site } from "@/lib/site";
import Brand from "./Brand";

export default function Footer() {
  const { phone, email, address, hours, mapQuery } = site.contact;
  const map = mapQuery || (address && `${site.name}, ${address}`);
  const rows = [
    { icon: MapPin, label: "Address", value: address, href: map && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(map)}` },
    { icon: Phone, label: "Phone", value: phone, href: phone && `tel:${phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email", value: email, href: email && `mailto:${email}` },
    { icon: Clock, label: "Office hours", value: hours, href: "" },
  ].filter((row) => row.value);
  const socials = Object.entries(site.social).filter(([, url]) => url);

  return (
    <footer id="contact" className="on-dark bg-navy pt-14 text-white">
      <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_.8fr_1.2fr]">
        <div>
          <Brand />
          <p className="mt-5 max-w-xs text-white/70">A learning community focused on knowledge, confidence, discipline and success.</p>
          {socials.length > 0 && (
            <p className="mt-6 text-sm text-white/70">
              {socials.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="mr-5 font-bold capitalize text-white underline underline-offset-4">{name}</a>
              ))}
            </p>
          )}
        </div>
        <nav aria-label="Quick links">
          <h2 className="font-display text-xl text-gold">Quick links</h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map((l) => <li key={l.href}><a href={l.href} className="text-white/80 hover:text-white hover:underline">{l.label}</a></li>)}
          </ul>
        </nav>
        <nav aria-label="Academic links">
          <h2 className="font-display text-xl text-gold">Academics</h2>
          <ul className="mt-4 space-y-2.5">
            {site.stages.filter((s) => s.offered).map((s) => <li key={s.name}><a href="#academics" className="text-white/80 hover:text-white hover:underline">{s.name}</a></li>)}
            <li><a href="#admissions" className="text-white/80 hover:text-white hover:underline">Admissions {site.session}</a></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-xl text-gold">Contact</h2>
          {rows.length ? <ul className="mt-4 space-y-4">
            {rows.map((r) => (
              <li key={r.label} className="flex gap-3">
                <r.icon aria-hidden className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <span><span className="sr-only">{r.label}: </span>
                  {r.href ? <a href={r.href} className="break-all underline-offset-4 hover:underline">{r.value}</a> : <span>{r.value}</span>}
                </span>
              </li>
            ))}
          </ul> : <p className="mt-4 text-sm leading-relaxed text-white/70">School contact details are being updated.</p>}
        </div>
      </div>
      {map && (
        <div className="wrap mt-10">
          <iframe title={`Map showing ${site.name}`} src={`https://www.google.com/maps?q=${encodeURIComponent(map)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full border-0" />
        </div>
      )}
      <p className="wrap mt-8 border-t border-white/10 py-6 text-sm text-white/65">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}
