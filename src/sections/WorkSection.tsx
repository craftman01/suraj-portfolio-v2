import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HudFrame } from '../components/ui/HudFrame';
import { HudButton, HudLink } from '../components/ui/HudButton';
import { projects } from '../data/projects';
import { projectMedia } from '../lib/projectMedia';

interface WorkSectionProps {
  onNext: () => void;
}

export function WorkSection({ onNext }: WorkSectionProps) {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center px-5 pt-20 pb-10 sm:px-8"
    >
      {/* Chapter header */}
      <div className="mb-8 flex flex-col items-center text-center">
        <span className="font-mono text-[11px] tracking-[0.24em] text-[#7dd3fc]/85 uppercase">
          03 / DEPTH 3.0 · SELECTED BUILDS
        </span>
        <h2
          id="work-heading"
          className="mt-1 font-display text-4xl font-bold tracking-[0.06em] text-white uppercase sm:text-5xl"
        >
          WORK
        </h2>
        <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#cbd5e1]/85 sm:text-sm">
          Select either floating showcase plane to dive into its full case study view.
        </p>
      </div>

      {/* Side-by-side floating Z-tunnel cards */}
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
        {projects.map((project, idx) => (
          <article
            key={project.slug}
            className="group flex flex-col items-center transition-transform duration-500 ease-out hover:-translate-y-1.5"
          >
            <Link
              to={`/work/${project.slug}`}
              className="relative block w-full focus-visible:outline-2 focus-visible:outline-[#7dd3fc] focus-visible:outline-offset-4"
              aria-label={`Open case study for ${project.title}`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-2xl bg-[#1e5eff]/18 opacity-65 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <HudFrame
                size="lg"
                interactive
                innerClassName="relative overflow-hidden bg-[#02091c]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={projectMedia[project.coverKey]}
                    alt={`${project.title} showcase visual`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#02091c]/82 via-transparent to-[#02091c]/20"
                  />
                  <span className="absolute top-3 left-3 border border-[#60a5fa]/45 bg-[#02091c]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#bae6fd] backdrop-blur-sm">
                    {project.index} · {project.year}
                  </span>
                  {project.coverIsConceptVisual && (
                    <span className="absolute top-3 right-3 border border-[#3b82f6]/40 bg-[#02091c]/75 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#93c5fd]/90 backdrop-blur-sm">
                      CONCEPT
                    </span>
                  )}
                  <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between text-xs text-[#e0f2fe]">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#93c5fd] sm:text-xs">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-display text-xs tracking-[0.12em] uppercase">
                      OPEN
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#7dd3fc]" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </HudFrame>
            </Link>

            <div className="relative z-10 -mt-4">
              <HudLink to={`/work/${project.slug}`} variant="primary">
                <span>{project.shortTitle}</span>
                <ArrowUpRight className="h-4 w-4 text-[#7dd3fc]" aria-hidden="true" />
              </HudLink>
            </div>

            <p className="mt-3 max-w-md text-center text-xs leading-relaxed text-[#cbd5e1]/85 sm:text-sm">
              {project.tagline}
            </p>
            <div className="mt-1.5 flex flex-wrap justify-center gap-2 font-mono text-[10px] text-[#7dd3fc]/80">
              {project.techStack.slice(0, 4).map((tech) => (
                <span key={tech}>#{tech.replace(/\s+/g, '')}</span>
              ))}
              {idx >= 0 && <span className="sr-only">{project.year}</span>}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <span className="font-mono text-[10px] tracking-[0.16em] text-[#94a3b8] uppercase">
          MORE BUILDS QUEUED FOR FUTURE RELEASE
        </span>
        <HudButton variant="ghost" onClick={onNext}>
          <span>OPEN CONTACT</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#7dd3fc]" aria-hidden="true" />
        </HudButton>
      </div>
    </section>
  );
}
