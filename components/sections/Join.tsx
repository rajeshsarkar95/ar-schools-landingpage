import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import EnquiryForm from "../EnquiryForm";
import SpotlightCard from "../SpotlightCard";
import { Reveal } from "../Motion";
import { GoldLine } from "./Accents";

export function Admissions() {
  return (
    <section id="admissions" aria-labelledby="admissions-title" className="on-dark relative isolate overflow-hidden border-t border-[#C6A66B]/25 bg-[#102747] bg-[radial-gradient(ellipse_at_78%_10%,rgba(198,166,107,0.14),transparent_42%)] py-16 text-white sm:py-20 lg:py-24">
      <div aria-hidden className="absolute -bottom-24 -left-24 h-[38rem] w-[28rem] rounded-t-full bg-navy/35" />
      <div className="wrap relative grid min-w-0 items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(22rem,.95fr)] lg:gap-16">
        <Reveal className="min-w-0">
          <div>
            <p className="label flex items-center gap-3 text-[#E2CB9B]">
              <GoldLine className="w-9 shrink-0" />
              Admissions Open {site.session}
            </p>
            <h2 id="admissions-title" className="h2 mt-5 text-balance lg:text-[clamp(3rem,4vw,4.25rem)]">Give Your Child the Foundation for a Brighter Tomorrow.</h2>
            <p className="mt-5 max-w-[38rem] text-base leading-[1.8] text-white/80 sm:text-lg">Join {site.name} and become part of a learning community focused on knowledge, confidence, discipline, and success.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#enquiry" className="btn btn-gold w-full justify-between sm:w-auto sm:justify-center">
                Apply for Admission
                <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn btn-line w-full sm:w-auto">Contact Our School</a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.12} className="min-w-0">
          <div id="enquiry">
            <SpotlightCard>
              <EnquiryForm />
            </SpotlightCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  const items = site.testimonials;
  if (!items.length) return null;

  return (
    <section aria-labelledby="voices-title" className="py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <h2 id="voices-title" className="h2 max-w-xl text-navy">What parents say</h2>
        <ul className="mt-8 grid gap-7 md:grid-cols-3">
          {items.map((t, i) => (
            <li key={i}>
              <figure className="flex h-full flex-col border-t-2 border-gold pt-5">
                <blockquote className="mt-4 flex-1 font-display text-2xl leading-snug text-navy">{t.quote}</blockquote>
                <figcaption className="mt-4 text-sm"><strong className="block">{t.parent}</strong>{t.studentClass}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
