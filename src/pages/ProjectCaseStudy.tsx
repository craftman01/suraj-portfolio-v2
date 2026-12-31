import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Layers, Monitor, Smartphone, Tablet, X } from 'lucide-react';
import { CosmicBackdrop } from '../components/canvas/CosmicBackdrop';
import { HudFrame } from '../components/ui/HudFrame';
import { HudAnchor, HudLink } from '../components/ui/HudButton';
import { getProjectBySlug, projects } from '../data/projects';
import { profile } from '../data/profile';
import { projectMedia } from '../lib/projectMedia';
import type { ProjectGalleryItem } from '../types/portfolio';

function ArchitectureVisual({ kind }: { kind: NonNullable<ProjectGalleryItem['mockKind']> }) {
  if (kind === 'brahma-modules') {
    const modules = [
      { code: '01', name: 'FEST HERO', desc: 'Landing banner, countdown mood & headline identity' },
      { code: '02', name: 'TECH EVENTS', desc: 'Categorized competition listings & participation info' },
      { code: '03', name: 'CULTURAL LINEUP', desc: 'Performance schedules, highlights & venue clarity' },
      { code: '04', name: 'MOBILE NAV', desc: 'Fast thumb-friendly access during live fest hours' },
    ];
    return (
      <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
        {modules.map((mod) => (
          <div
            key={mod.code}
            className="border border-[#3b82f6]/40 bg-[#051438]/80 p-5"
          >
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#7dd3fc]">
              MODULE {mod.code}
            </span>
            <h4 className="mt-2 font-display text-xl font-bold tracking-[0.06em] text-white uppercase">
              {mod.name}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#cbd5e1]/85">{mod.desc}</p>
          </div>
        ))}
      </div>
    );
  }

  if (kind === 'brahma-responsive') {
    const viewports = [
      { icon: Monitor, label: 'DESKTOP', spec: '1440px Grid', bar: 'w-full' },
      { icon: Tablet, label: 'TABLET', spec: '768px Adaptive', bar: 'w-3/4' },
      { icon: Smartphone, label: 'MOBILE', spec: '390px Priority', bar: 'w-1/2' },
    ];
    return (
      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <div className="font-mono text-[11px] tracking-[0.18em] text-[#7dd3fc]">
          RESPONSIVE BREAKPOINT STRATEGY
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {viewports.map(({ icon: Icon, label, spec, bar }) => (
            <div key={label} className="border border-[#3b82f6]/40 bg-[#051438]/80 p-5 text-center">
              <Icon className="mx-auto h-7 w-7 text-[#7dd3fc]" aria-hidden="true" />
              <div className="mt-3 font-display text-lg font-semibold tracking-[0.08em] text-white">
                {label}
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#93c5fd]">{spec}</div>
              <div className="mt-4 h-1.5 w-full bg-[#02091c]">
                <div className={`h-full bg-gradient-to-r from-[#1e5eff] to-[#7dd3fc] ${bar}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'song-flow') {
    const steps = [
      { step: '01', title: 'USER PROMPT', text: 'Mood, vibe, genre, or conversation cue typed in chat' },
      { step: '02', title: 'AI INTERACTION', text: 'Bot interprets preferences & conversational context' },
      { step: '03', title: 'TRACK CURATION', text: 'Tailored song suggestions returned inside message feed' },
    ];
    return (
      <div className="p-6 sm:p-8">
        <div className="mb-5 font-mono text-[11px] tracking-[0.18em] text-[#7dd3fc]">
          CONVERSATIONAL RECOMMENDATION PIPELINE
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step} className="relative border border-[#38bdf8]/40 bg-[#051438]/80 p-5">
              <span className="font-mono text-[11px] text-[#7dd3fc]">STEP {item.step}</span>
              <h4 className="mt-2 font-display text-lg font-bold tracking-[0.06em] text-white">
                {item.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#cbd5e1]/85">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // song-architecture
  const layers = [
    { name: 'Chat UI Shell', detail: 'Responsive React message layout, input bar & scroll behavior' },
    { name: 'Conversation State', detail: 'Structured message history distinguishing user prompts & bot replies' },
    { name: 'AI Bot Layer', detail: 'Recommendation logic mapping user interaction cues to song suggestions' },
    { name: 'UI Polish', detail: 'Clean visual rhythm designed for mobile & desktop messaging comfort' },
  ];
  return (
    <div className="p-6 sm:p-8">
      <div className="mb-5 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#7dd3fc]">
        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
        <span>REACT COMPONENT ARCHITECTURE</span>
      </div>
      <div className="space-y-3">
        {layers.map((layer, idx) => (
          <div
            key={layer.name}
            className="flex flex-col justify-between gap-2 border border-[#3b82f6]/40 bg-[#051438]/80 px-5 py-3.5 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#7dd3fc]">0{idx + 1}</span>
              <span className="font-display text-base font-semibold tracking-[0.06em] text-white uppercase">
                {layer.name}
              </span>
            </div>
            <span className="text-xs text-[#cbd5e1]/85">{layer.detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectCaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        navigate('/#work');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  if (!project) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <CosmicBackdrop activeSection="work" />
        <HudFrame size="lg" innerClassName="max-w-md p-8">
          <p className="font-mono text-xs tracking-[0.18em] text-[#7dd3fc]">ERROR 404</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-[0.06em] text-white uppercase">
            PROJECT NOT FOUND
          </h1>
          <p className="mt-3 text-sm text-[#cbd5e1]/85">
            That case study doesn&apos;t exist yet. Return to the Work gallery to explore active
            builds.
          </p>
          <div className="mt-6">
            <HudLink to="/#work">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>BACK TO WORK</span>
            </HudLink>
          </div>
        </HudFrame>
      </div>
    );
  }

  const nextProject = projects.find((p) => p.slug !== project.slug);

  return (
    <div className="relative min-h-screen">
      <CosmicBackdrop activeSection="work" />

      {/* Pinned top-right chamfered X close button mirroring sztanki.com case study */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 flex items-center justify-between px-4 py-4 sm:px-7 sm:py-6">
        <div className="pointer-events-auto">
          <HudFrame size="sm" innerClassName="px-3 py-2 font-mono text-[11px] tracking-[0.16em] text-[#bae6fd]">
            CASE STUDY · {project.index}
          </HudFrame>
        </div>

        <Link
          to="/#work"
          aria-label="Close case study and return to Work"
          title="Close (Esc)"
          className="pointer-events-auto block"
        >
          <HudFrame
            size="sm"
            interactive
            className="h-11 w-11 sm:h-12 sm:w-12"
            innerClassName="flex items-center justify-center text-[#cbd5e1] group-hover:text-[#7dd3fc]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </HudFrame>
        </Link>
      </header>

      {/* Split-screen layout: pinned left HUD overview + scrollable right showcase stack */}
      <main className="mx-auto grid max-w-7xl gap-10 px-5 pt-24 pb-20 sm:px-8 lg:grid-cols-[400px_1fr] lg:gap-12 lg:pt-28">
        {/* Left column (sticky on desktop) */}
        <motion.aside
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <HudFrame size="lg" active scanline innerClassName="space-y-6 p-6 sm:p-7">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#7dd3fc]">
                {project.category}
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-[0.04em] text-white uppercase sm:text-4xl">
                {project.title}
              </h1>
            </div>

            <div>
              <h2 className="font-display text-xs font-semibold tracking-[0.2em] text-[#7dd3fc] uppercase">
                OVERVIEW
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">{project.overview}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-y border-[#3b82f6]/30 py-4">
              <div>
                <h3 className="font-display text-[11px] tracking-[0.2em] text-[#7dd3fc] uppercase">
                  ROLE
                </h3>
                <p className="mt-1 text-sm font-medium text-white">{project.role}</p>
              </div>
              <div>
                <h3 className="font-display text-[11px] tracking-[0.2em] text-[#7dd3fc] uppercase">
                  YEAR
                </h3>
                <p className="mt-1 font-mono text-sm font-medium text-white">{project.year}</p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xs font-semibold tracking-[0.2em] text-[#7dd3fc] uppercase">
                TECH STACK
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#3b82f6]/45 bg-[#081d4f]/75 px-2.5 py-1 font-mono text-[11px] text-[#bae6fd]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              {project.liveUrl ? (
                <HudAnchor href={project.liveUrl} target="_blank" rel="noreferrer">
                  <span>LAUNCH PROJECT</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </HudAnchor>
              ) : (
                <HudAnchor href={profile.githubUrl} target="_blank" rel="noreferrer">
                  <span>VIEW GITHUB</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </HudAnchor>
              )}
              <HudLink to="/#work" variant="ghost">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>ALL WORK</span>
              </HudLink>
            </div>
          </HudFrame>
        </motion.aside>

        {/* Right column: Scrollable showcase panels */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          {project.gallery.map((item) => (
            <figure key={item.id} className="space-y-3">
              <HudFrame size="lg" innerClassName="overflow-hidden bg-[#02091c]/85">
                {item.imageKey ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={projectMedia[item.imageKey]}
                      alt={item.caption}
                      className="h-full w-full object-cover"
                    />
                    {item.isConceptVisual && (
                      <span className="absolute top-3 right-3 border border-[#3b82f6]/45 bg-[#02091c]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#bae6fd] backdrop-blur-sm">
                        CONCEPT VISUAL
                      </span>
                    )}
                  </div>
                ) : item.mockKind ? (
                  <ArchitectureVisual kind={item.mockKind} />
                ) : null}
              </HudFrame>
              <figcaption className="px-1 font-mono text-[11px] leading-relaxed text-[#94a3b8]">
                {item.caption}
              </figcaption>
            </figure>
          ))}

          {/* Problem & Engineering Approach */}
          <HudFrame size="md" innerClassName="space-y-6 p-6 sm:p-8">
            <div>
              <h2 className="font-display text-lg font-bold tracking-[0.08em] text-[#7dd3fc] uppercase">
                THE CHALLENGE
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">{project.problem}</p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold tracking-[0.08em] text-[#7dd3fc] uppercase">
                IMPLEMENTATION APPROACH
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#cbd5e1]">
                {project.approach.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#7dd3fc] shadow-[0_0_8px_#38bdf8]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-3 border-t border-[#3b82f6]/30 pt-5 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <div key={h.label} className="border border-[#3b82f6]/25 bg-[#051438]/60 px-4 py-3">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[#7dd3fc]">
                    {h.label}
                  </div>
                  <div className="mt-1 text-sm font-medium text-white">{h.value}</div>
                </div>
              ))}
            </div>
          </HudFrame>

          {/* Next project switcher */}
          {nextProject && (
            <div className="flex justify-end pt-2">
              <HudLink to={`/work/${nextProject.slug}`} variant="ghost">
                <span>NEXT: {nextProject.shortTitle}</span>
                <ArrowUpRight className="h-4 w-4 text-[#7dd3fc]" aria-hidden="true" />
              </HudLink>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
