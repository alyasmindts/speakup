import { IG_LINK, waLink } from "./Navbar";
import Reveal from "../components/Reveal";

const STATS = [
  { value: "4", label: "Materi Inti" },
  { value: "50+", label: "Minimal Peserta" },
  { value: "4", label: "Karya per Siswa" },
  { value: "100%", label: "Full Praktik" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-950 pt-28 pb-20 lg:pt-32 lg:pb-28">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-navy-600/40 blur-[120px]" />
        <div className="absolute top-24 -right-24 h-[30rem] w-[30rem] rounded-full bg-flame-600/25 blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)] [background-size:56px_56px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-bold tracking-[0.2em] text-flame-300 uppercase backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-flame-500" />
              </span>
              Program Workshop Siswa SD &amp; SMP
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-[2.6rem] leading-[1.03] font-black tracking-tight text-white sm:text-6xl xl:text-[4.4rem]">
              SPEAK UP
              <br />
              <span className="text-shine">&amp; DIGITAL</span>
              <br />
              TALENT
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100/85">
              Menciptakan Generasi <span className="font-bold text-white">Percaya Diri, Kreatif,</span> dan Siap Berkarya
              di Era Digital melalui <span className="font-bold text-white">Public Speaking &amp; Positive Branding Student</span>.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-7 inline-flex flex-col gap-1 rounded-2xl border-l-4 border-flame-500 bg-gradient-to-r from-white/10 to-transparent py-4 pr-8 pl-5 backdrop-blur">
              <span className="text-sm font-bold text-white sm:text-base">Speak with Confidence</span>
              <span className="text-sm font-bold text-flame-300 sm:text-base">Create with Creativity</span>
              <span className="text-sm font-bold text-navy-200 sm:text-base">Build Your Positive Digital Identity</span>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={waLink("Hero — Daftarkan Sekolah Anda")}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-flame-500 to-flame-600 px-7 py-4 text-sm font-extrabold text-white shadow-2xl shadow-flame-600/40 transition hover:-translate-y-0.5"
              >
                Daftarkan Sekolah Anda
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href="#materi"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Lihat Materi Program
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <dl className="mt-12 grid max-w-lg grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-3xl font-extrabold text-flame-400">{s.value}</dt>
                  <dd className="mt-1 text-[11px] font-semibold tracking-wider text-navy-200 uppercase">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* visual */}
        <Reveal delay={200} className="relative">
          <div className="relative mx-auto max-w-lg">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-flame-500/30 via-navy-500/20 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
              <img
                src="/images/hero-speaking.jpg"
                alt="Siswa tampil percaya diri berbicara di depan umum"
                className="h-[26rem] w-full object-cover sm:h-[32rem]"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/15 bg-navy-950/60 p-4 backdrop-blur-md">
                <p className="text-[11px] font-bold tracking-[0.18em] text-flame-300 uppercase">Metode</p>
                <p className="mt-1 text-sm font-bold text-white">Learning by Doing • Project Based Learning</p>
              </div>
            </div>

            <div className="animate-floaty absolute -top-6 -left-6 hidden rounded-2xl border border-white/15 bg-white/95 px-4 py-3 shadow-xl sm:block">
              <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">Output Siswa</p>
              <p className="font-display text-lg font-extrabold text-navy-900">1 Digital Portfolio</p>
            </div>
            <a
              href={IG_LINK}
              target="_blank"
              rel="noreferrer"
              className="animate-floaty absolute -right-4 -bottom-6 hidden items-center gap-2 rounded-2xl bg-gradient-to-r from-flame-500 to-flame-600 px-4 py-3 text-white shadow-xl shadow-flame-600/40 sm:flex"
              style={{ animationDelay: "1.4s" }}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 3.05A6.75 6.75 0 1 0 18.75 12 6.75 6.75 0 0 0 12 5.25Zm0 11.13A4.38 4.38 0 1 1 16.38 12 4.38 4.38 0 0 1 12 16.38Zm6.99-11.4a1.58 1.58 0 1 1-1.57-1.58 1.58 1.58 0 0 1 1.57 1.58Z" />
              </svg>
              <span className="text-xs font-extrabold">Lihat Dokumentasi</span>
            </a>
          </div>
        </Reveal>
      </div>

      {/* marquee */}
      <div className="relative mt-16 overflow-hidden border-y border-white/10 bg-white/5 py-4">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-10">
              {["P5", "ODL", "LDKS", "Class Meeting", "MPLS", "Projek Literasi", "Workshop Sekolah", "Ekstrakurikuler"].map((t) => (
                <span key={t} className="flex items-center gap-3 text-sm font-bold tracking-[0.16em] text-navy-200 uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-flame-500" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
