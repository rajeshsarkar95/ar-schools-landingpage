import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import { site } from "@/lib/site";
import { teachers } from "@/lib/teachers";
import { philosophy, strengths, values } from "@/components/Reveal (1)";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Reveal } from "@/components/Motion";

export const metadata: Metadata = {
  title: "About Us | A.R. Public School",
  description:
    "Discover A.R. Public School's story, values, school life and approach to learning in Pilibhit, Uttar Pradesh.",
};

const container = "mx-auto w-full max-w-[120rem] px-4 sm:px-6 lg:px-8";
const eyebrow =
  "text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7A5F28] sm:text-xs";
const sectionTitle =
  "font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#142D4D]";
const imageMotion =
  "object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none";

const aims = [
  {
    title: "Our vision",
    text: "Capable, kind and confident young people, ready to contribute to their community.",
    dark: true,
  },
  {
    title: "Our mission",
    text: "Sound teaching, steady discipline and opportunities for every child to discover their strengths.",
    dark: false,
  },
];

const whyItems = strengths
  .filter((item) => item.confirmed)
  .flatMap((item, index) => {
    const photo = site.gallery[index];
    return photo ? [{ ...item, photo }] : [];
  })
  .filter((item) => item.photo.image);

const teacherProfiles = teachers.filter(
  (teacher) => teacher.name.trim() && teacher.qualification.trim() && teacher.image,
);

const gallery = site.gallery.filter((photo) => photo.image && photo.title);
const galleryLayouts = [
  "md:col-span-2 lg:col-span-7 lg:row-span-2",
  "md:col-span-1 lg:col-span-5",
  "md:col-span-1 lg:col-span-5",
  "md:col-span-1 lg:col-span-4",
  "md:col-span-1 lg:col-span-4",
  "md:col-span-2 lg:col-span-4",
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <section
          id="about"
          aria-labelledby="about-title"
          className="bg-[#102744] pb-16 pt-[11rem] text-white sm:pb-20 md:pt-[13rem] lg:pb-24 xl:pt-[14rem]"
        >
          <div
            className={`${container} grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}
          >
            <div className="max-w-2xl">
              <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/70">
                <ol className="flex items-center gap-2">
                  <li>
                    <Link href="/" className="underline-offset-4 hover:underline">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-[#E5CB91]">
                    About Us
                  </li>
                </ol>
              </nav>
              <Reveal>
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5CB91] sm:text-xs">
                  A.R. Public School
                </p>
                <h1
                  id="about-title"
                  className="font-display text-[clamp(2.8rem,6.4vw,5.8rem)] font-medium leading-[0.99] tracking-[-0.025em] text-balance"
                >
                  More Than Education.
                  <em className="mt-2 block font-normal text-[#E5CB91]">
                    A Foundation for Life.
                  </em>
                </h1>
                <p className="mt-6 max-w-xl text-pretty text-base leading-[1.8] text-white/75 sm:text-lg">
                  A place to learn, grow in confidence and build character.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="#our-story"
                    className="inline-flex min-h-14 items-center justify-between gap-5 bg-[#D6B56F] px-6 text-sm font-bold text-[#102744] hover:bg-[#E5CB91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CB91] sm:justify-center"
                  >
                    Discover Our Journey
                    <ArrowDown aria-hidden className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/#academics"
                    className="inline-flex min-h-14 items-center justify-between gap-5 border border-white/45 px-6 text-sm font-bold text-white hover:border-[#E5CB91] hover:text-[#E5CB91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CB91] sm:justify-center"
                  >
                    Explore Our School
                    <ArrowRight aria-hidden className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="min-w-0">
              <figure className="group relative aspect-[4/3] overflow-hidden border border-[#D6B56F]/50 bg-[#142D4D] lg:aspect-[1.13/1]">
                <Image
                  src={site.images.hero.src}
                  alt={site.images.hero.alt}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className={imageMotion}
                />
                <figcaption className="absolute inset-x-0 bottom-0 border-t border-[#E5CB91]/60 bg-[#102744]/85 px-5 py-3 text-xs tracking-wide text-white/90 sm:px-7 sm:py-4">
                  A.R. Public School
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        <section
          id="our-story"
          aria-labelledby="story-title"
          className="scroll-mt-24 bg-[#F6F8FC] py-16 sm:py-20 lg:py-28"
        >
          <div
            className={`${container} grid items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-20`}
          >
            <Reveal>
              <figure className="group relative aspect-[4/3] overflow-hidden bg-[#E8EDF4]">
                <Image
                  src={site.images.about.src}
                  alt={site.images.about.alt}
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className={imageMotion}
                />
                <figcaption className="absolute inset-x-0 bottom-0 border-t border-[#E5CB91]/70 bg-[#102744]/85 px-5 py-3 text-sm text-white">
                  Learning together at A.R. Public School
                </figcaption>
              </figure>
            </Reveal>

            <div className="max-w-2xl">
              <Reveal>
                <p className={eyebrow}>Our Story</p>
                <h2 id="story-title" className={`${sectionTitle} mt-4`}>
                  A school day with purpose.
                </h2>
                <p className="mt-6 text-pretty text-base leading-[1.85] text-[#64748B] sm:text-lg">
                  At {site.name}, learning is about more than marks. We want
                  children to read widely, think clearly, speak with confidence
                  and treat others with respect.
                </p>
                <p className="mt-4 text-pretty text-base leading-[1.85] text-[#64748B]">
                  Lessons that build strong basics, time to create and play, and
                  routines that teach responsibility are part of the school’s
                  learning story.
                </p>
                <Link
                  href="/#about"
                  className="mt-7 inline-flex min-h-12 items-center gap-3 border-b border-[#D6B56F] pb-2 text-sm font-bold text-[#142D4D] hover:text-[#1765B5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1765B5]"
                >
                  Read more about the school
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        {aims.length > 0 && (
          <section
            id="vision-mission"
            aria-label="Vision and mission"
            className="bg-white py-16 sm:py-20 lg:py-24"
          >
            <div className={`${container} grid gap-px bg-[#D6B56F]/60 md:grid-cols-2`}>
              {aims.map((aim, index) => (
                <Reveal key={aim.title} delay={index * 0.08} className="h-full">
                  <article
                    className={`h-full p-7 sm:p-10 lg:p-14 ${
                      aim.dark
                        ? "bg-[#142D4D] text-white"
                        : "bg-[#F6F8FC] text-[#142D4D]"
                    }`}
                  >
                    <p
                      className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                        aim.dark ? "text-[#E5CB91]" : "text-[#7A5F28]"
                      }`}
                    >
                      {aim.title}
                    </p>
                    <p className="mt-5 max-w-xl font-display text-[clamp(1.7rem,3vw,2.7rem)] leading-[1.25]">
                      {aim.text}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {values.length > 0 && (
          <section
            aria-labelledby="values-title"
            className="bg-[#F6F8FC] py-16 sm:py-20 lg:py-28"
          >
            <div className={container}>
              <Reveal className="max-w-3xl">
                <p className={eyebrow}>What Guides Us</p>
                <h2 id="values-title" className={`${sectionTitle} mt-4`}>
                  The values behind every step.
                </h2>
              </Reveal>
              <ul className="mt-10 grid border-t border-[#142D4D]/15 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
                {values.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <li
                      key={value.title}
                      className="border-b border-[#142D4D]/15 py-7 sm:px-6 sm:first:pl-0 lg:px-8 lg:py-9 lg:nth-[3n+1]:pl-0"
                    >
                      <Reveal delay={(index % 3) * 0.07}>
                        <Icon
                          aria-hidden
                          strokeWidth={1.4}
                          className="h-6 w-6 text-[#1765B5]"
                        />
                        <h3 className="mt-4 font-display text-2xl text-[#142D4D]">
                          {value.title}
                        </h3>
                        <p className="mt-2 max-w-sm text-sm leading-[1.8] text-[#64748B]">
                          {value.text}
                        </p>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        {whyItems.length > 0 && (
          <section
            aria-labelledby="why-title"
            className="bg-white py-16 sm:py-20 lg:py-28"
          >
            <div className={container}>
              <Reveal className="max-w-3xl">
                <p className={eyebrow}>Why A.R. Public School</p>
                <h2 id="why-title" className={`${sectionTitle} mt-4`}>
                  A thoughtful approach to growing up.
                </h2>
              </Reveal>
              <div className="mt-10 space-y-10 lg:mt-16 lg:space-y-16">
                {whyItems.map((item, index) => (
                  <article
                    key={item.title}
                    className={`grid items-center gap-7 border-b border-[#142D4D]/15 pb-10 lg:grid-cols-2 lg:gap-16 lg:pb-16 ${
                      index % 2 ? "lg:[&>figure]:order-2" : ""
                    }`}
                  >
                    <Reveal>
                      <figure className="group relative aspect-[4/3] overflow-hidden bg-[#E8EDF4]">
                        <Image
                          src={item.photo.image}
                          alt={item.photo.alt}
                          fill
                          sizes="(min-width: 1024px) 48vw, 100vw"
                          className={imageMotion}
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 border-t border-[#E5CB91]/70 bg-[#102744]/85 px-5 py-3 text-sm text-white">
                          {item.photo.title}
                        </figcaption>
                      </figure>
                    </Reveal>
                    <Reveal delay={0.08}>
                      <p className={eyebrow}>Our Commitment</p>
                      <h3 className="mt-4 font-display text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.12] text-[#142D4D]">
                        {item.title}
                      </h3>
                      <p className="mt-5 max-w-xl text-pretty text-base leading-[1.85] text-[#64748B]">
                        {item.text}
                      </p>
                    </Reveal>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {teacherProfiles.length > 0 && (
          <section
            aria-labelledby="teachers-title"
            className="bg-[#F6F8FC] py-16 sm:py-20 lg:py-28"
          >
            <div className={container}>
              <Reveal className="max-w-3xl">
                <p className={eyebrow}>Our Teachers</p>
                <h2 id="teachers-title" className={`${sectionTitle} mt-4`}>
                  Meet some of our educators.
                </h2>
              </Reveal>
              <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-10">
                {teacherProfiles.map((teacher, index) => (
                  <li key={teacher.id}>
                    <Reveal delay={index * 0.08}>
                      <figure className="group relative aspect-[4/3] overflow-hidden bg-white">
                        <Image
                          src={teacher.image}
                          alt={teacher.alt}
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                          className={`${imageMotion} object-contain`}
                        />
                      </figure>
                      <div className="border-b border-[#D6B56F] py-5">
                        <h3 className="font-display text-2xl text-[#142D4D]">
                          {teacher.name}
                        </h3>
                        <p className="mt-2 text-sm font-semibold text-[#1765B5]">
                          {teacher.qualification}
                        </p>
                        <p className="mt-1 text-sm text-[#64748B]">
                          {teacher.specialization || "Subject details not provided"}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {gallery.length > 0 && (
          <section
            aria-labelledby="life-title"
            className="bg-[#102744] py-16 text-white sm:py-20 lg:py-28"
          >
            <div className={container}>
              <Reveal className="max-w-3xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5CB91] sm:text-xs">
                  School Life
                </p>
                <h2
                  id="life-title"
                  className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.08] tracking-[-0.02em]"
                >
                  Everyday moments, shared together.
                </h2>
              </Reveal>
              <ul className="mt-10 grid auto-rows-[16rem] grid-cols-1 gap-3 md:auto-rows-[20rem] md:grid-cols-2 lg:mt-14 lg:auto-rows-[22rem] lg:grid-cols-12 lg:grid-rows-[22rem_22rem_18rem] lg:gap-5">
                {gallery.map((photo, index) => (
                  <li
                    key={`${photo.title}-${photo.image}`}
                    className={`min-w-0 ${galleryLayouts[index % galleryLayouts.length]}`}
                  >
                    <Reveal className="h-full">
                      <figure className="group relative h-full overflow-hidden border border-[#D6B56F]/35 bg-[#142D4D]">
                        <Image
                          src={photo.image}
                          alt={photo.alt}
                          fill
                          sizes="(min-width: 1024px) 60vw, (min-width: 768px) 50vw, 100vw"
                          className={imageMotion}
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 border-t border-[#E5CB91]/60 bg-[#102744]/85 px-4 py-3 font-display text-xl text-white sm:px-6 sm:py-4 sm:text-2xl">
                          {photo.title}
                        </figcaption>
                      </figure>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {philosophy.length > 0 && (
          <section
            aria-labelledby="philosophy-title"
            className="bg-[#F6F8FC] py-16 sm:py-20 lg:py-28"
          >
            <div
              className={`${container} grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}
            >
              <Reveal>
                <BookOpen
                  aria-hidden
                  strokeWidth={1.2}
                  className="h-8 w-8 text-[#1765B5]"
                />
                <p className={`${eyebrow} mt-5`}>Our Philosophy</p>
                <h2 id="philosophy-title" className={`${sectionTitle} mt-4`}>
                  Education That Goes Beyond Books.
                </h2>
              </Reveal>
              <ul className="grid border-t border-[#142D4D]/20 sm:grid-cols-2">
                {philosophy.map((idea, index) => (
                  <li
                    key={idea}
                    className="flex items-center gap-4 border-b border-[#142D4D]/20 py-5 sm:px-5 lg:py-7"
                  >
                    <span
                      aria-hidden="true"
                      className="font-display text-sm text-[#7A5F28]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-2xl text-[#142D4D]">
                      {idea}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section
          id="admissions"
          aria-labelledby="admissions-title"
          className="bg-[#142D4D] py-16 text-white sm:py-20 lg:py-24"
        >
          <div
            className={`${container} grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-14`}
          >
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5CB91] sm:text-xs">
                Admissions
              </p>
              <h2
                id="admissions-title"
                className="mt-4 max-w-3xl font-display text-[clamp(2.3rem,5.5vw,4.4rem)] font-medium leading-[1.04]"
              >
                Your Child&apos;s Bright Future Begins Here.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/#admissions"
                className="inline-flex min-h-14 items-center justify-between gap-5 bg-[#D6B56F] px-6 text-sm font-bold text-[#102744] hover:bg-[#E5CB91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CB91]"
              >
                Apply for Admission
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <Link
                href="/#enquiry"
                className="inline-flex min-h-14 items-center justify-between gap-5 border border-white/45 px-6 text-sm font-bold text-white hover:border-[#E5CB91] hover:text-[#E5CB91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CB91]"
              >
                Admission Enquiry
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex min-h-14 items-center justify-between gap-5 border border-white/45 px-6 text-sm font-bold text-white hover:border-[#E5CB91] hover:text-[#E5CB91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CB91]"
              >
                Contact Our School
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
