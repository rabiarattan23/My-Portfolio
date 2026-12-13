import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronUp,
  FileSpreadsheet,
  Landmark,
  Layers,
  TrendingUp,
} from 'lucide-react';
import type { Project } from '../data/projects';
import { AnimatedCounter } from './AnimatedCounter';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeRatioTab, setActiveRatioTab] = useState(0);

  const isFeatured = project.type === 'featured-business';
  const isResearch = project.type === 'published-research';
  const isRatio = project.type === 'ratio-analysis';
  const isBanking = project.type === 'banking-statistics';

  return (
    <motion.article
      data-gsap="reveal"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className={`card-surface group relative overflow-hidden rounded-2xl p-6 sm:p-8 ${
        isFeatured ? 'lg:col-span-2 lg:p-10' : ''
      }`}
    >
      {/* Subtle top-right ambient glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
          project.badgeVariant === 'red' ? 'bg-[#FF1744]/10 opacity-50' : 'bg-[#007FFF]/12 opacity-45'
        }`}
      />

      {/* Header Row */}
      <div className="relative flex flex-wrap items-start justify-between gap-4 border-b border-white/8 pb-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-heading text-xs font-bold tracking-[0.2em] text-[#FF1744] tabular-nums">
              PROJECT {project.number}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/30" aria-hidden="true" />
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-heading text-[11px] font-semibold tracking-wider uppercase ${
                project.badgeVariant === 'red'
                  ? 'border-[#FF1744]/40 bg-[#FF1744]/12 text-[#FF6B85]'
                  : 'border-[#007FFF]/40 bg-[#007FFF]/12 text-[#66B2FF]'
              }`}
            >
              {isFeatured && <Briefcase className="h-3 w-3" aria-hidden="true" />}
              {isResearch && <BookOpen className="h-3 w-3" aria-hidden="true" />}
              {isRatio && <BarChart3 className="h-3 w-3" aria-hidden="true" />}
              {isBanking && <Landmark className="h-3 w-3" aria-hidden="true" />}
              {project.badge}
            </span>
            {project.role && (
              <span className="inline-flex items-center rounded-full border border-white/12 bg-[#171A21] px-3 py-1 text-xs font-medium text-white">
                Role: <span className="ml-1 text-[#007FFF]">{project.role}</span>
              </span>
            )}
            {project.timeframe && (
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#A0A6B2]">
                {project.timeframe}
              </span>
            )}
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#A0A6B2] uppercase">
              {project.category}
            </p>
            <h3 className="mt-1 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1.5 font-manrope text-sm font-medium text-[#007FFF] sm:text-base">
              {project.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#007FFF]/50 bg-[#007FFF]/12 px-4 py-2.5 font-heading text-xs font-semibold tracking-wider text-white transition-all duration-300 hover:bg-[#007FFF] hover:shadow-[0_0_24px_-4px_rgba(0,127,255,0.65)]"
        >
          <span>VIEW PROJECT</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>

      {/* Distinct Body Layouts Per Project Type */}
      {isFeatured && (
        <div className="relative mt-7 grid gap-8 lg:grid-cols-12">
          {/* Left: Overview & Responsibilities */}
          <div className="space-y-5 lg:col-span-7">
            <p className="text-sm leading-relaxed text-[#A0A6B2] sm:text-base">{project.overview}</p>

            <div>
              <h4 className="mb-3 font-heading text-xs font-semibold tracking-[0.18em] text-white uppercase">
                {project.responsibilitiesTitle}
              </h4>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-white/6 bg-[#08090C]/70 p-3 text-xs leading-relaxed text-[#A0A6B2]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007FFF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Financial Dashboard Highlights */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#08090C]/90 p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-heading text-[11px] font-semibold tracking-[0.2em] text-[#A0A6B2] uppercase">
                  Business Performance Highlights
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#007FFF]">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  Daily Ledger Verified
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {project.metrics?.map((metric) => (
                  <div
                    key={metric.label}
                    className={`rounded-xl border p-4 ${
                      metric.accent === 'red'
                        ? 'border-[#FF1744]/30 bg-[#FF1744]/[0.06]'
                        : 'border-[#007FFF]/35 bg-[#007FFF]/[0.07]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium tracking-wider text-[#A0A6B2] uppercase">
                        {metric.label}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          metric.accent === 'red' ? 'bg-[#FF1744]' : 'bg-[#007FFF]'
                        }`}
                      />
                    </div>
                    <div
                      className={`mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl ${
                        metric.accent === 'red' ? 'text-[#FF4D6D]' : 'text-[#38A3FF]'
                      }`}
                    >
                      <AnimatedCounter target={metric.value} prefix={metric.prefix} />
                    </div>
                    <p className="mt-1.5 text-[11px] text-[#A0A6B2]">{metric.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/8 bg-[#11141B] p-3.5 text-xs text-[#A0A6B2]">
              <span className="font-semibold text-white">Scope Note:</span> Figures shown reflect
              reported revenue and reported profit from the operational financial tracker.
            </div>
          </div>
        </div>
      )}

      {isResearch && (
        <div className="relative mt-6 space-y-6">
          <p className="text-sm leading-relaxed text-[#A0A6B2] sm:text-base">{project.overview}</p>

          {/* CAPM & WACC Visual Highlights */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#007FFF]/30 bg-[#08090C]/85 p-4">
              <div className="flex items-center justify-between">
                <span className="font-heading text-xs font-bold tracking-[0.16em] text-[#007FFF]">
                  CAPM FRAMEWORK
                </span>
                <span className="text-[11px] text-[#A0A6B2]">Cost of Equity</span>
              </div>
              <p className="mt-2 font-heading text-sm font-semibold text-white">
                K<sub>e</sub> = R<sub>f</sub> + β (R<sub>m</sub> − R<sub>f</sub>)
              </p>
              <p className="mt-1 text-xs text-[#A0A6B2]">
                Applied across 5-year historical data with beta sensitivity testing.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#08090C]/85 p-4">
              <div className="flex items-center justify-between">
                <span className="font-heading text-xs font-bold tracking-[0.16em] text-[#FF4D6D]">
                  WACC MODELING
                </span>
                <span className="text-[11px] text-[#A0A6B2]">Capital Structure</span>
              </div>
              <p className="mt-2 font-heading text-sm font-semibold text-white">
                Pre-Tax &amp; After-Tax Debt + Equity Weighting
              </p>
              <p className="mt-1 text-xs text-[#A0A6B2]">
                Comparative 5-year financing cost study: boAt vs. JBL / Harman.
              </p>
            </div>
          </div>

          {/* Contributions list preview */}
          <ul className="space-y-2 text-xs text-[#A0A6B2] sm:text-sm">
            {project.responsibilities.slice(0, 4).map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007FFF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {project.documentSlot?.status === 'available' && project.documentSlot.url && (
            <div className="rounded-xl border border-[#007FFF]/35 bg-[#007FFF]/[0.06] px-4 py-3 text-xs text-white">
              <span className="font-semibold">{project.documentSlot.label}</span>
            </div>
          )}
        </div>
      )}

      {isRatio && project.comparison && (
        <div className="relative mt-6 space-y-5">
          <p className="text-sm leading-relaxed text-[#A0A6B2] sm:text-base">{project.overview}</p>

          {/* Interactive Entity Comparison Header */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-[#08090C]/80 p-3.5">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-[#007FFF] uppercase">
                Entity A
              </span>
              <p className="mt-1 font-heading text-sm font-semibold text-white">
                {project.comparison.entityA.name}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#08090C]/80 p-3.5">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-[#FF4D6D] uppercase">
                Entity B
              </span>
              <p className="mt-1 font-heading text-sm font-semibold text-white">
                {project.comparison.entityB.name}
              </p>
            </div>
          </div>

          {/* Interactive Ratio Category Switcher */}
          {project.comparison.categories && (
            <div className="rounded-xl border border-white/10 bg-[#08090C]/85 p-4">
              <div className="flex flex-wrap gap-2">
                {project.comparison.categories.map((cat, idx) => (
                  <button
                    key={cat.title}
                    type="button"
                    onClick={() => setActiveRatioTab(idx)}
                    className={`rounded-lg px-3 py-1.5 font-heading text-[11px] font-semibold tracking-wider transition-colors ${
                      activeRatioTab === idx
                        ? 'bg-[#007FFF] text-white'
                        : 'border border-white/10 bg-[#11141B] text-[#A0A6B2] hover:text-white'
                    }`}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                <p className="text-xs leading-relaxed text-white/90">
                  {project.comparison.categories[activeRatioTab]?.description}
                </p>
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#11141B]/70 px-3 py-2 text-[11px] text-[#A0A6B2]">
                  <Layers className="h-3.5 w-3.5 shrink-0 text-[#007FFF]" aria-hidden="true" />
                  <span>
                    {project.comparison.categories[activeRatioTab]?.editableMetricsPlaceholder}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Expandable Details */}
          <div>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#007FFF] hover:underline"
              aria-expanded={expanded}
            >
              <span>{expanded ? 'Hide detailed contributions' : 'Expand detailed contributions'}</span>
              {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
            {expanded && (
              <ul className="mt-3 space-y-2 border-t border-white/8 pt-3 text-xs text-[#A0A6B2]">
                {project.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007FFF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {isBanking && project.comparison && (
        <div className="relative mt-6 space-y-5">
          <p className="text-sm leading-relaxed text-[#A0A6B2] sm:text-base">{project.overview}</p>

          {/* Public vs Private Sector Banking Comparison Frame */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#007FFF]/25 bg-[#08090C]/85 p-4">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-[#007FFF] uppercase">
                Sector Segment 01
              </span>
              <p className="mt-1 font-heading text-sm font-semibold text-white">
                {project.comparison.entityA.name}
              </p>
              <p className="mt-0.5 text-[11px] text-[#A0A6B2]">
                {project.comparison.entityA.subtitle}
              </p>
            </div>
            <div className="rounded-xl border border-[#FF1744]/25 bg-[#08090C]/85 p-4">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-[#FF4D6D] uppercase">
                Sector Segment 02
              </span>
              <p className="mt-1 font-heading text-sm font-semibold text-white">
                {project.comparison.entityB.name}
              </p>
              <p className="mt-0.5 text-[11px] text-[#A0A6B2]">
                {project.comparison.entityB.subtitle}
              </p>
            </div>
          </div>

          {/* Excel Statistical Pipeline + Dashboard Slot */}
          <div className="rounded-xl border border-white/10 bg-[#08090C]/85 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-heading text-[11px] font-semibold tracking-wider text-white uppercase">
                <FileSpreadsheet className="h-3.5 w-3.5 text-[#007FFF]" aria-hidden="true" />
                Excel Statistical &amp; Forecasting Workflow
              </span>
              <span className="text-[11px] text-[#A0A6B2]">2021 — 2025</span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {['Correlation', 'Regression', 'Time-Trend', 'Forecasting'].map((step, i) => (
                <div
                  key={step}
                  className="rounded-lg border border-white/8 bg-[#11141B] px-2.5 py-2 text-center"
                >
                  <div className="text-[10px] font-semibold text-[#007FFF] tabular-nums">
                    0{i + 1}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-white">{step}</div>
                </div>
              ))}
            </div>
            {project.documentSlot?.status === 'available' && project.documentSlot.url && (
              <p className="mt-3 text-[11px] text-[#A0A6B2]">
                <span className="font-semibold text-white">{project.documentSlot.label}</span>
              </p>
            )}
          </div>

          {/* Expandable Case Study */}
          <div>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#007FFF] hover:underline"
              aria-expanded={expanded}
            >
              <span>{expanded ? 'Hide case study details' : 'Expand statistical case study'}</span>
              {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
            {expanded && (
              <ul className="mt-3 space-y-2 border-t border-white/8 pt-3 text-xs text-[#A0A6B2]">
                {project.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1744]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Key Skills Footer Strip */}
      <div className="relative mt-6 border-t border-white/8 pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.keySkills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-white/8 bg-[#171A21]/80 px-2.5 py-1 text-[11px] font-medium text-[#A0A6B2]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
