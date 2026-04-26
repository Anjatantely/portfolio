"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export type ProjectCardProps = {
  title: string;
  description: string;
  tags: string[];
  link: string;
  index?: number;
};

export default function ProjectCard({
  title,
  description,
  tags,
  link,
  index = 0,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.05 }}
      className="group relative flex flex-col rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-indigo-400/60 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-indigo-500/50"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {title}
        </h3>
        <Link
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title}`}
          className="text-slate-400 transition-colors group-hover:text-indigo-500 dark:group-hover:text-indigo-400"
        >
          <ArrowIcon />
        </Link>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600 dark:bg-slate-800/80 dark:text-slate-300"
          >
            {tag}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

function ArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  );
}
