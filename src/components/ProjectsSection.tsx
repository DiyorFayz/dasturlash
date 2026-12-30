"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderPlus, Heart } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { projects, type Project } from "@/data/projects";
import {
  cardGridContainer,
  HOVER_TRANSITION,
  sectionFadeUp,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

const MINIMUM_SLOTS = 3;

function ProjectCard({ project }: { project: Project }) {
  const { lang } = useApp();
  const pt = TRANSLATIONS[lang].projects;
  const localized = pt.items[project.id];
  const title = localized?.title ?? project.title;
  const description = localized?.description ?? project.description;
  const category = localized?.category ?? project.category;

  if (project.isPlaceholder) {
    return (
      <motion.div
        variants={sectionFadeUp}
        whileHover={{ y: -3 }}
        transition={HOVER_TRANSITION}
        className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border border-dashed border-black/[0.14] bg-white/40 p-8 text-center backdrop-blur-xs transition-colors duration-300 hover:border-[#2563EB]/40 hover:bg-white/70 dark:border-white/[0.14] dark:bg-white/[0.03] dark:hover:border-[#2563EB]/50 dark:hover:bg-white/[0.06]"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.07] bg-white text-[#6E6E73] shadow-2xs dark:border-white/[0.1] dark:bg-white/[0.08] dark:text-[#A1A1AA]">
          <FolderPlus className="h-4 w-4" />
        </div>

        <span className="mt-4 inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#2563EB]/6 px-3 py-1 text-xs font-medium text-[#2563EB]">
          {pt.soon}
        </span>

        <h3 className="mt-3 text-base font-medium text-[#111111] dark:text-[#F5F5F7]">
          {title}
        </h3>
        <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-[#6E6E73] dark:text-[#A1A1AA]">
          {description}
        </p>
      </motion.div>
    );
  }

  const cardBody = (
    <>
      <div>
        <div
          className={`mb-6 flex h-52 w-full items-center justify-center overflow-hidden rounded-xl border border-black/[0.06] p-6 sm:h-60 dark:border-white/[0.08] ${
            project.logoBg ?? "bg-[#FAFAFA] dark:bg-white/[0.04]"
          }`}
        >
          {project.icon ? (
            <Image
              src={project.icon}
              alt={`${title} logotipi`}
              width={240}
              height={240}
              className="max-h-40 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#2563EB]/15 bg-[#2563EB]/8 text-[#2563EB] transition-transform duration-500 group-hover:scale-105">
              <Heart className="h-9 w-9" />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#6E6E73] dark:text-[#A1A1AA]">
          <span>{category}</span>
          <span>{project.year}</span>
        </div>

        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#111111] transition-colors group-hover:text-[#2563EB] dark:text-[#F5F5F7]">
          {title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1AA]">
          {description}
        </p>
      </div>

      {(project.internalUrl || project.liveUrl || project.githubUrl) && (
        <div className="mt-6 flex items-center gap-4 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
          {project.internalUrl ? (
            <span className="inline-flex items-center gap-1 text-sm font-medium text-[#111111] transition-colors group-hover:text-[#2563EB] dark:text-[#F5F5F7]">
              <span>{pt.viewSections}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          ) : (
            <>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#111111] transition-colors hover:text-[#2563EB] dark:text-[#F5F5F7]"
                >
                  <span>{pt.view}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6E6E73] transition-colors hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-white"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Kod</span>
                </a>
              )}
            </>
          )}
        </div>
      )}
    </>
  );

  if (project.internalUrl) {
    return (
      <motion.article
        variants={sectionFadeUp}
        whileHover={{ y: -4 }}
        transition={HOVER_TRANSITION}
        className="group flex flex-col rounded-2xl border border-black/[0.07] bg-white/80 backdrop-blur-sm transition-all duration-300 hover:border-sky-400/50 hover:bg-white hover:shadow-[0_0_28px_-6px_rgba(56,189,248,0.28)] dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.07] dark:hover:shadow-[0_0_30px_-6px_rgba(34,211,238,0.28)]"
      >
        <Link
          href={project.internalUrl}
          className="flex flex-1 flex-col justify-between p-6 sm:p-7"
        >
          {cardBody}
        </Link>
      </motion.article>
    );
  }

  return (
    <motion.article
      variants={sectionFadeUp}
      whileHover={{ y: -4 }}
      transition={HOVER_TRANSITION}
      className="group flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white/80 p-6 backdrop-blur-sm transition-all duration-300 hover:border-sky-400/50 hover:bg-white hover:shadow-[0_0_28px_-6px_rgba(56,189,248,0.28)] sm:p-7 dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.07] dark:hover:shadow-[0_0_30px_-6px_rgba(34,211,238,0.28)]"
    >
      {cardBody}
    </motion.article>
  );
}

function PlaceholderCard({ index }: { index: number }) {
  return (
    <motion.div
      variants={sectionFadeUp}
      whileHover={{ y: -3 }}
      transition={HOVER_TRANSITION}
      className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-black/[0.14] bg-white/40 p-7 text-center backdrop-blur-xs transition-colors duration-300 hover:border-[#2563EB]/40 hover:bg-white/70"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.07] bg-white text-[#6E6E73] shadow-2xs">
        <FolderPlus className="h-4 w-4" />
      </div>

      <span className="mt-4 inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#2563EB]/6 px-3 py-1 text-xs font-medium text-[#2563EB]">
        Tez kunda
      </span>

      <h3 className="mt-3 text-base font-medium text-[#111111]">
        Yangi loyiha joyi
      </h3>
      <p className="mt-1.5 max-w-[220px] text-xs leading-relaxed text-[#6E6E73]">
        Loyiha #{index + 1} tez orada ushbu bo‘limga qo‘shiladi.
      </p>
    </motion.div>
  );
}

export function ProjectsSection() {
  const { lang } = useApp();
  const pt = TRANSLATIONS[lang].projects;
  const placeholderCount = Math.max(0, MINIMUM_SLOTS - projects.length);

  return (
    <section id="loyihalar" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={sectionFadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-2xl"
        >
          <span className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
            {pt.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F5F7]">
            {pt.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6E6E73] dark:text-[#A1A1AA]">
            {pt.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={cardGridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          {Array.from({ length: placeholderCount }).map((_, idx) => (
            <PlaceholderCard
              key={`placeholder-${projects.length + idx}`}
              index={projects.length + idx}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
