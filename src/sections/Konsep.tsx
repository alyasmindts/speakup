import Reveal, { SectionTitle } from "../components/Reveal";

const SPOKES = [
  { tag: "Karya 1", title: "Video Public Speaking", desc: "Rekaman siswa tampil percaya diri." },
  { tag: "Karya 2", title: "Poster Digital (Canva)", desc: "Desain konten edukatif visual." },
  { tag: "Karya 3", title: "Video Personal Branding", desc: "Video edukasi & perkenalan diri." },
  { tag: "Karya 4", title: "Website Portofolio", desc: "Rumah digital seluruh karya siswa." },
];

export default function Konsep() {
  return (
    <section
      id="output"
      className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flame-600/15 blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(#ffffff55_1px,transparent_1px)] [background-size:26px_26px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionTitle
            light
            eyebrow="Konsep Utama"
            title={
              <>
                1 Student = <span className="text-flame-400">1 Digital Portfolio</span>
              </>
            }
            desc="Sebuah “Creative Digital Camp” di mana setiap siswa menyelesaikan misi hingga menghasilkan karya nyata — cukup dengan HP / smartphone yang mereka miliki."
          />
        </Reveal>

        <div className="mt-16 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
          <div className="grid gap-5">
            {SPOKES.slice(0, 2).map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <SpokeCard {...s} align="right" />
              </Reveal>
            ))}
          </div>

          <Reveal delay={60}>
            <div className="relative mx-auto grid h-56 w-56 place-items-center sm:h-64 sm:w-64">
              <div className="absolute inset-0 animate-spin rounded-full border border-dashed border-flame-400/40" style={{ animationDuration: "26s" }} />
              <div className="absolute inset-5 rounded-full border border-white/10" />
              <div className="animate-floaty grid h-40 w-40 place-items-center rounded-full bg-gradient-to-br from-flame-500 to-flame-700 text-center shadow-[0_25px_60px_-15px_rgba(249,126,22,0.7)] sm:h-44 sm:w-44">
                <div>
                  <p className="font-display text-xl leading-tight font-black text-white">Siswa</p>
                  <p className="mt-1 text-[11px] font-bold tracking-widest text-flame-100 uppercase">&amp; Smartphone</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5">
            {SPOKES.slice(2).map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <SpokeCard {...s} align="left" />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={100}>
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Video Public Speaking", "Poster Digital", "Video Personal Branding", "Website Portofolio"].map((o) => (
              <div key={o} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 backdrop-blur">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-emerald-400">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                </span>
                <span className="text-sm font-bold text-white">{o}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SpokeCard({ tag, title, desc, align }: { tag: string; title: string; desc: string; align: "left" | "right" }) {
  return (
    <div
      className={`rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur transition hover:border-flame-400/50 hover:bg-white/[0.1] ${
        align === "right" ? "lg:text-right" : ""
      }`}
    >
      <span className="text-[10px] font-extrabold tracking-[0.22em] text-flame-400 uppercase">{tag}</span>
      <h3 className="mt-2 font-display text-lg font-bold text-white">{title}</h3>
      <p className="mt-1 text-sm text-navy-200/75">{desc}</p>
    </div>
  );
}
