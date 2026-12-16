import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import Footer from "@/components/Footer";
import GalleryExperience from "@/components/gallery/GalleryExperience";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Gallery | A.R. Public School",
  description:
    "A glimpse of learning, friendship and celebration at A.R. Public School.",
};

const action =
  "inline-flex min-h-14 items-center justify-between gap-5 px-6 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CB91] sm:justify-center";

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <section
          aria-labelledby="gallery-title"
          className="bg-[#102744] pb-14 pt-[11rem] text-white sm:pb-16 md:pt-[13rem] lg:pb-20 xl:pt-[14rem]"
        >
          <div className="wrap">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/70">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="underline-offset-4 hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-[#E5CB91]">
                  Gallery
                </li>
              </ol>
            </nav>

            <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5CB91] sm:text-xs">
                  A.R. Public School
                </p>
                <h1
                  id="gallery-title"
                  className="mt-5 max-w-4xl font-display text-[clamp(2.8rem,6.4vw,5.8rem)] font-medium leading-[0.99] tracking-[-0.025em] text-balance"
                >
                  Moments That Make Our School.
                </h1>
              </div>
              <p className="max-w-xl border-l border-[#D6B56F] pl-5 text-pretty text-base leading-[1.8] text-white/75 sm:text-lg lg:justify-self-end">
                A glimpse of learning, friendship and celebration at{" "}
                {site.name}.
              </p>
            </div>
            <div aria-hidden className="mt-10 h-px w-full bg-[#D6B56F]/60" />
          </div>
        </section>

        <GalleryExperience />

        <section
          id="admissions"
          aria-labelledby="gallery-cta-title"
          className="bg-[#142D4D] py-16 text-white sm:py-20 lg:py-24"
        >
          <div className="wrap grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5CB91] sm:text-xs">
                Join Our Community
              </p>
              <h2
                id="gallery-cta-title"
                className="mt-4 max-w-3xl font-display text-[clamp(2.3rem,5.5vw,4.4rem)] font-medium leading-[1.04]"
              >
                Become Part of Our School Family.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#admissions"
                className={`${action} bg-[#D6B56F] text-[#102744] hover:bg-[#E5CB91]`}
              >
                Apply for Admission
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <Link
                href="/#contact"
                className={`${action} border border-white/45 text-white hover:border-[#E5CB91] hover:text-[#E5CB91]`}
              >
                Contact Our School
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
