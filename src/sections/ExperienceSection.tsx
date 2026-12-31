import { ArrowRight, Briefcase, GraduationCap } from 'lucide-react';
import { HudFrame } from '../components/ui/HudFrame';
import { HudButton } from '../components/ui/HudButton';
import { profile } from '../data/profile';
import { cn } from '../lib/cn';

interface ExperienceSectionProps {
  onNext: () => void;
}

export function ExperienceSection({ onNext }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center px-5 pt-20 pb-10 sm:px-8"
    >
      {/* Chapter header */}
      <div className="mb-6 flex flex-col items-center text-center sm:mb-8">
        <span className="font-mono text-[11px] tracking-[0.24em] text-[#7dd3fc]/85 uppercase">
          02 / DEPTH 2.0 · CAREER &amp; CREDENTIALS
        </span>
        <h2
          id="experience-heading"
          className="mt-1 font-display text-4xl font-bold tracking-[0.06em] text-white uppercase sm:text-5xl"
        >
          EXPERIENCE
        </h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.9fr] lg:gap-6">
        {/* Roles */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-display text-sm font-semibold tracking-[0.14em] text-[#7dd3fc] uppercase">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>TIMELINE</span>
          </div>

          {profile.experience.map((job) => (
            <HudFrame
              key={job.id}
              size="md"
              active={job.current}
              interactive={!job.current}
              scanline={job.current}
              innerClassName="p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-[0.04em] text-white uppercase sm:text-2xl">
                    {job.role}
                  </h3>
                  <p className="text-xs font-medium text-[#7dd3fc] sm:text-sm">
                    {job.company}
                    {job.organizationNote ? (
                      <span className="text-[#93c5fd]/75"> · {job.organizationNote}</span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#94a3b8]">{job.location}</p>
                </div>
                <span
                  className={cn(
                    'px-2 py-0.5 font-mono text-[10px] tracking-[0.08em]',
                    job.current
                      ? 'border border-[#7dd3fc]/60 bg-[#0d3178]/85 text-[#e0f2fe]'
                      : 'border border-[#3b82f6]/40 bg-[#071840]/75 text-[#cbd5e1]',
                  )}
                >
                  {job.period}
                </span>
              </div>

              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#cbd5e1]/92 sm:text-[13px]">
                {job.highlights.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#60a5fa] shadow-[0_0_8px_#3b82f6]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#3b82f6]/35 bg-[#04102b]/80 px-2 py-0.5 font-mono text-[10px] text-[#93c5fd]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </HudFrame>
          ))}
        </div>

        {/* Education + Skill Matrix */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-display text-sm font-semibold tracking-[0.14em] text-[#7dd3fc] uppercase">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>EDUCATION</span>
          </div>

          <div className="space-y-3">
            {profile.education.map((edu) => (
              <HudFrame key={edu.id} size="sm" interactive innerClassName="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-semibold tracking-[0.04em] text-white uppercase">
                    {edu.degree}
                  </h3>
                  <span className="shrink-0 font-mono text-[10px] text-[#7dd3fc]">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#93c5fd]">{edu.institution}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#cbd5e1]/80">{edu.detail}</p>
              </HudFrame>
            ))}
          </div>

          <div className="pt-1">
            <h3 className="mb-2.5 font-display text-sm font-semibold tracking-[0.14em] text-[#7dd3fc] uppercase">
              TECH STACK
            </h3>
            <HudFrame size="md" innerClassName="space-y-3 p-4">
              {profile.skillGroups.map((group) => (
                <div key={group.label}>
                  <p className="mb-1.5 font-mono text-[10px] tracking-[0.16em] text-[#7dd3fc]/85">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="border border-[#3b82f6]/40 bg-[#081d4f]/75 px-2 py-0.5 text-[11px] text-[#e2e8f0]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </HudFrame>
          </div>
        </div>
      </div>

      <div className="mt-5 flex justify-center">
        <HudButton variant="ghost" onClick={onNext}>
          <span>PROCEED TO WORK</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#7dd3fc]" aria-hidden="true" />
        </HudButton>
      </div>
    </section>
  );
}
