import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AtSign, Check, Copy, Download, ExternalLink, Mail, Send } from 'lucide-react';
import { ContactPillar } from '../components/canvas/ContactPillar';
import { HudFrame } from '../components/ui/HudFrame';
import { HudAnchor, HudButton } from '../components/ui/HudButton';
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons';
import { profile } from '../data/profile';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [showComposer, setShowComposer] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio inquiry from ${name.trim() || 'a visitor'}`,
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim() || 'Sent via portfolio'}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex min-h-full w-full flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-8 sm:px-8"
    >
      <ContactPillar />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <span className="font-mono text-[11px] tracking-[0.24em] text-[#7dd3fc]/85 uppercase">
          04 / DEPTH 4.0 · OPEN CHANNEL
        </span>
        <h2
          id="contact-heading"
          className="mt-1 font-display text-4xl font-bold tracking-[0.06em] text-white uppercase sm:text-6xl"
        >
          CONTACT
        </h2>

        <div className="mt-7 w-full">
          <HudFrame size="lg" active scanline innerClassName="px-5 py-6 sm:px-9 sm:py-8">
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#e2e8f0] sm:text-base">
              {profile.contactPrompt}
            </p>

            {/* Primary email readout + actions */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group flex cursor-pointer items-center gap-2 border border-[#3b82f6]/55 bg-[#071a47]/85 px-4 py-2.5 font-mono text-xs text-[#bae6fd] transition-colors hover:border-[#7dd3fc] hover:text-white sm:text-sm"
                title="Click to copy email address"
              >
                <Mail className="h-4 w-4 text-[#7dd3fc]" aria-hidden="true" />
                <span>{profile.email}</span>
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100" aria-hidden="true" />
                )}
              </button>

              {profile.cvUrl && (
                <HudAnchor href={profile.cvUrl} download="Suraj_M_Rajeev_CV.pdf">
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CV PDF</span>
                </HudAnchor>
              )}

              <HudButton
                variant="ghost"
                onClick={() => setShowComposer((prev) => !prev)}
              >
                <Send className="h-3.5 w-3.5 text-[#7dd3fc]" aria-hidden="true" />
                <span>{showComposer ? 'CLOSE' : 'MESSAGE'}</span>
              </HudButton>
            </div>

            {copied && (
              <p role="status" className="mt-2.5 font-mono text-[11px] tracking-[0.12em] text-emerald-300">
                EMAIL COPIED TO CLIPBOARD
              </p>
            )}

            <AnimatePresence initial={false}>
              {showComposer && (
                <motion.form
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24 }}
                  className="mt-5 overflow-hidden text-left"
                >
                  <div className="space-y-3 border-t border-[#3b82f6]/35 pt-5">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#93c5fd]">
                          YOUR NAME
                        </span>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="w-full border border-[#3b82f6]/45 bg-[#02091c]/80 px-3 py-2 text-sm text-white placeholder-[#64748b] focus:border-[#7dd3fc] focus:outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#93c5fd]">
                          SUBJECT
                        </span>
                        <input
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Front-end opportunity / project"
                          className="w-full border border-[#3b82f6]/45 bg-[#02091c]/80 px-3 py-2 text-sm text-white placeholder-[#64748b] focus:border-[#7dd3fc] focus:outline-none"
                        />
                      </label>
                    </div>
                    <label className="block">
                      <span className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#93c5fd]">
                        MESSAGE
                      </span>
                      <textarea
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the role, project, or idea..."
                        className="w-full resize-none border border-[#3b82f6]/45 bg-[#02091c]/80 px-3 py-2 text-sm text-white placeholder-[#64748b] focus:border-[#7dd3fc] focus:outline-none"
                      />
                    </label>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-[#94a3b8]">
                        Opens your default email client pre-filled to {profile.email}
                      </span>
                      <HudButton type="submit">
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>OPEN DRAFT</span>
                      </HudButton>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </HudFrame>
        </div>

        {/* Square chamfered social tiles */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <HudFrame
              size="sm"
              interactive
              className="h-13 w-13 sm:h-15 sm:w-15"
              innerClassName="flex items-center justify-center text-[#cbd5e1] group-hover:text-[#7dd3fc]"
            >
              <LinkedInIcon className="h-5 w-5 sm:h-6 sm:w-6" />
            </HudFrame>
          </a>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <HudFrame
              size="sm"
              interactive
              className="h-13 w-13 sm:h-15 sm:w-15"
              innerClassName="flex items-center justify-center text-[#cbd5e1] group-hover:text-[#7dd3fc]"
            >
              <GitHubIcon className="h-5 w-5 sm:h-6 sm:w-6" />
            </HudFrame>
          </a>

          <a href={`mailto:${profile.email}`} aria-label="Send email" title={profile.email}>
            <HudFrame
              size="sm"
              interactive
              className="h-13 w-13 sm:h-15 sm:w-15"
              innerClassName="flex items-center justify-center text-[#cbd5e1] group-hover:text-[#7dd3fc]"
            >
              <AtSign className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </HudFrame>
          </a>

          <a
            href={profile.previousPortfolioUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Previous React portfolio"
            title="React Portfolio v1"
          >
            <HudFrame
              size="sm"
              interactive
              className="h-13 w-13 sm:h-15 sm:w-15"
              innerClassName="flex items-center justify-center text-[#cbd5e1] group-hover:text-[#7dd3fc]"
            >
              <ExternalLink className="h-5 w-5" aria-hidden="true" />
            </HudFrame>
          </a>
        </div>

        <footer className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 font-mono text-[10px] tracking-[0.12em] text-[#94a3b8]">
          <span>© {new Date().getFullYear()} {profile.fullName.toUpperCase()}</span>
          <span>REACT · TYPESCRIPT · TAILWIND</span>
        </footer>
      </div>
    </section>
  );
}
