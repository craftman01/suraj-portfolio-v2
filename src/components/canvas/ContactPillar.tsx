/**
 * Pure CSS + radial-light vertical particle vortex pillar for the Contact section,
 * echoing sztanki.com's dramatic glowing horizon portal behind the social HUD tiles.
 */
export function ContactPillar() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 bottom-0 -z-0 flex items-center justify-center overflow-hidden"
    >
      {/* Vertical energy column */}
      <div className="h-[92%] w-[2px] bg-gradient-to-t from-[#7dd3fc]/85 via-[#3b82f6]/45 to-transparent shadow-[0_0_28px_rgba(56,189,248,0.65)]" />
      <div className="absolute h-[82%] w-[220px] bg-gradient-to-t from-[#1e5eff]/28 via-[#3b82f6]/12 to-transparent blur-3xl sm:w-[320px]" />

      {/* Horizontal glowing vortex ring */}
      <div className="absolute bottom-[16%] h-14 w-[78%] max-w-[680px] rounded-[100%] border border-[#60a5fa]/40 bg-[#1e5eff]/8 shadow-[0_0_65px_rgba(59,130,246,0.34),inset_0_0_30px_rgba(125,211,252,0.18)]" />
      <div className="absolute bottom-[17%] h-7 w-[52%] max-w-[440px] rounded-[100%] border border-[#7dd3fc]/50 bg-[#38bdf8]/10 blur-[1px]" />
    </div>
  );
}
