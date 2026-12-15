"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BookOpen, GraduationCap, UserRound, X } from "lucide-react";
import { teachers, type TeacherProfile } from "@/lib/teachers";
import { Reveal } from "../Motion";

const easing = [0.22, 1, 0.36, 1] as const;
const cardSizes = "(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw";

export default function Teachers() {
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherProfile | null>(null);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = useReducedMotion();
  const modalDuration = reducedMotion ? 0 : 0.28;

  function openProfile(teacher: TeacherProfile, opener: HTMLButtonElement) {
    openerRef.current = opener;
    setSelectedTeacher(teacher);
    setClosing(false);
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  }

  function requestClose() {
    if (selectedTeacher) setClosing(true);
  }

  function finishClose() {
    if (dialogRef.current?.open) dialogRef.current.close();
    setSelectedTeacher(null);
    setClosing(false);
    openerRef.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <section
        id="teachers"
        aria-labelledby="teachers-title"
        className="relative scroll-mt-24 overflow-hidden border-y border-[#C6A66B]/20 bg-[#FAF8F3] py-16 text-[#102747] sm:py-20 lg:py-24"
      >
        <div aria-hidden className="pointer-events-none absolute -right-28 top-20 h-72 w-72 rounded-full border border-[#C6A66B]/20" />
        <div aria-hidden className="pointer-events-none absolute -right-12 top-36 h-40 w-40 rounded-full border border-[#C6A66B]/25" />
        <div className="relative mx-auto max-w-[120rem] px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/55 bg-white/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A5F28] shadow-[0_10px_30px_-24px_rgba(16,39,71,0.5)] sm:text-[11px]">
              <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-[#C6A66B]" />
              Our Faculty
            </p>
            <h2
              id="teachers-title"
              className="mt-5 text-balance font-display text-[clamp(2rem,6vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#102747]"
            >
              Meet the People Behind Every Success
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-[15px] leading-[1.8] text-[#102747]/70 sm:text-base">
              Dedicated educators, inspiring mentors, and passionate teachers committed to shaping bright futures.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6 xl:grid-cols-4">
            {teachers.map((teacher, index) => (
              <li key={teacher.id} className="min-w-0">
                <Reveal delay={index * 0.07} className="h-full">
                  <TeacherCard
                    teacher={teacher}
                    index={index}
                    onOpen={(button) => openProfile(teacher, button)}
                  />
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#102747]/10 pt-5 text-center sm:flex-row sm:text-left">
            <p className="text-xs leading-relaxed text-[#102747]/60">
              Verified names and professional details will be published when confirmed.
            </p>
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A5F28]">
              <span aria-hidden className="h-px w-7 bg-[#C6A66B]" />
              Faculty profiles
            </span>
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        aria-label={selectedTeacher?.name || "Teacher profile"}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            requestClose();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) requestClose();
        }}
        onClose={() => {
          setSelectedTeacher(null);
          setClosing(false);
          openerRef.current?.focus({ preventScroll: true });
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-transparent p-0 text-[#102747] backdrop:bg-[#071527]/75"
      >
        <AnimatePresence onExitComplete={finishClose}>
          {selectedTeacher && !closing && (
            <motion.div
              key={selectedTeacher.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: modalDuration, ease: easing }}
              className="grid min-h-full w-full place-items-center overflow-y-auto p-3 sm:p-6"
              onClick={(event) => {
                if (event.target === event.currentTarget) requestClose();
              }}
            >
              <motion.article
                initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.97, y: reducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.98, y: reducedMotion ? 0 : 8 }}
                transition={{ duration: modalDuration, ease: easing }}
                aria-labelledby="teacher-profile-name"
                className="relative grid w-full max-w-4xl overflow-hidden rounded-xl border border-[#C6A66B]/40 bg-[#FAF8F3] shadow-[0_32px_90px_-28px_rgba(0,0,0,0.65)] sm:max-h-[min(88dvh,52rem)] sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
              >
                <div className="relative min-h-[16rem] bg-[#EDF1F7] sm:min-h-[30rem]">
                  <TeacherPhoto
                    teacher={selectedTeacher}
                    sizes="(min-width: 640px) 40vw, 100vw"
                    className="object-contain"
                  />
                </div>

                <div className="relative min-w-0 overflow-y-auto p-6 sm:p-8 lg:p-10">
                  <button
                    type="button"
                    autoFocus
                    onClick={requestClose}
                    aria-label="Close teacher profile"
                    className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-[#102747]/15 bg-white text-[#102747] transition-colors hover:border-[#C6A66B] hover:bg-[#FAF8F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5F28] motion-reduce:transition-none"
                  >
                    <X aria-hidden strokeWidth={1.5} className="h-5 w-5" />
                  </button>

                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A5F28]">
                    Faculty profile
                  </p>
                  <h3 id="teacher-profile-name" className="mt-3 pr-12 font-display text-3xl leading-tight text-[#102747] sm:text-4xl">
                    {selectedTeacher.name || "Name to be confirmed"}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#102747]/65">
                    {selectedTeacher.designation || "Professional designation not provided"}
                  </p>

                  <dl className="mt-7 space-y-5 border-y border-[#102747]/15 py-6">
                    <ProfileDetail
                      icon={GraduationCap}
                      label="Qualification"
                      value={selectedTeacher.qualification}
                    />
                    <ProfileDetail
                      icon={BookOpen}
                      label="Teaching subject / specialization"
                      value={selectedTeacher.specialization}
                    />
                    <ProfileDetail
                      icon={UserRound}
                      label="Teaching experience"
                      value={selectedTeacher.experience}
                    />
                  </dl>

                  <div className="mt-6">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A5F28]">
                      About
                    </h4>
                    <p className="mt-2 text-[14px] leading-[1.8] text-[#102747]/75">
                      {selectedTeacher.description || "A professional introduction has not been provided yet."}
                    </p>
                  </div>
                </div>
              </motion.article>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}

function TeacherCard({
  teacher,
  index,
  onOpen,
}: {
  teacher: TeacherProfile;
  index: number;
  onOpen: (button: HTMLButtonElement) => void;
}) {
  return (
    <article className="group h-full overflow-hidden rounded-2xl border border-[#102747]/10 bg-white shadow-[0_24px_60px_-42px_rgba(16,39,71,0.7)] transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#C6A66B]/70 hover:shadow-[0_32px_70px_-42px_rgba(16,39,71,0.8)] motion-reduce:transform-none motion-reduce:transition-none">
      <button
        type="button"
        onClick={(event) => onOpen(event.currentTarget)}
        aria-label={`View teacher portrait ${index + 1}; profile details pending confirmation`}
        aria-haspopup="dialog"
        className="flex h-full w-full flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#8A6D32]"
      >
        <div className="relative aspect-[8/7] w-full overflow-hidden bg-[linear-gradient(145deg,#EDF1F7,#E4EBF4)]">
          <TeacherPhoto
            teacher={teacher}
            sizes={cardSizes}
            className="object-contain transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
          />
          <span aria-hidden className="pointer-events-none absolute inset-3 border border-white/0 transition-colors duration-500 group-hover:border-white/70 motion-reduce:transition-none" />
          <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-[#102747]/88 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm backdrop-blur-sm">
            Faculty · {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A5F28]">
            {teacher.qualification || "Qualification to be confirmed"}
          </p>
          <h3 className="mt-2 font-display text-[1.45rem] leading-tight text-[#102747]">
            {teacher.name || "Name to be confirmed"}
          </h3>
          <p className="mt-1 text-[13px] leading-relaxed text-[#102747]/65">
            {teacher.designation || "Designation not provided"}
          </p>
          <span aria-hidden className="mt-5 h-px w-10 bg-[#C6A66B] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full motion-reduce:transition-none" />
          <div className="mt-4 flex min-h-11 items-center justify-between gap-3 text-[12px] leading-relaxed text-[#102747]/70">
            <span>{teacher.specialization || "Teaching subject to be confirmed"}</span>
            <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0 text-[#8A6D32] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
          </div>
        </div>
      </button>
    </article>
  );
}

function TeacherPhoto({
  teacher,
  sizes,
  className,
}: {
  teacher: TeacherProfile;
  sizes: string;
  className: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="absolute inset-0 grid place-items-center bg-[#EDF1F7] text-[#102747]/55">
        <span className="flex flex-col items-center gap-2">
          <UserRound aria-hidden className="h-10 w-10" strokeWidth={1} />
          <span className="text-xs">Portrait unavailable</span>
        </span>
      </span>
    );
  }

  return (
    <Image
      src={teacher.image}
      alt={teacher.alt}
      fill
      sizes={sizes}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function ProfileDetail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof GraduationCap;
  label: string;
  value: string;
}) {
  return (
    <div className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3">
      <Icon aria-hidden strokeWidth={1.4} className="mt-0.5 h-5 w-5 text-[#8A6D32]" />
      <div>
        <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#7A5F28]">
          {label}
        </dt>
        <dd className="mt-1 text-[14px] leading-relaxed text-[#102747]/80">
          {value || "Not provided"}
        </dd>
      </div>
    </div>
  );
}
