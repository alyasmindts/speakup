import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import ReelEmbed from "../components/ReelEmbed";
import { IG_LINK, Logo, PHONE_DISPLAY, waLink } from "./Navbar";

export default function Penutup() {
  return (
    <>
      {/* Penutup */}
      <section className="relative py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-navy-50 px-4 py-1.5 text-[11px] font-extrabold tracking-[0.2em] text-navy-700 uppercase ring-1 ring-navy-100">
              Penutup
            </span>
            <h2 className="mt-5 font-display text-3xl leading-tight font-extrabold text-navy-950 sm:text-4xl">
              Bukan Sekadar Pengguna Teknologi, Tetapi{" "}
              <span className="text-flame-600">Kreator yang Percaya Diri</span>
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Melalui pengalaman belajar yang interaktif dan berbasis praktik, setiap peserta akan menghasilkan karya
              digital yang menjadi awal perjalanan mereka membangun kompetensi abad ke-21. Kami berharap program ini
              menjadi salah satu kegiatan unggulan sekolah dalam meningkatkan kualitas peserta didik yang{" "}
              <strong className="text-navy-900">komunikatif, kreatif, inovatif,</strong> dan siap menghadapi tantangan
              era digital.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section id="kontak" className="px-5 pb-20 lg:px-8">
        <Reveal className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 px-5 py-10 shadow-2xl shadow-navy-900/30 sm:rounded-[2rem] sm:px-10 sm:py-14 lg:px-14">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-flame-600/30 blur-[100px]" />
              <div className="absolute -right-16 -bottom-24 h-80 w-80 rounded-full bg-navy-500/40 blur-[100px]" />
              <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,#ffffff33_1px,transparent_1px),linear-gradient(to_bottom,#ffffff33_1px,transparent_1px)] [background-size:48px_48px]" />
            </div>

            <div className="relative grid items-start gap-10 lg:grid-cols-[1.15fr_0.9fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-flame-500/15 px-4 py-1.5 text-[11px] font-extrabold tracking-[0.2em] text-flame-300 uppercase ring-1 ring-flame-400/30">
                  Call To Action
                </span>
                <h2 className="mt-5 font-display text-3xl leading-tight font-black text-white sm:text-5xl">
                  Segera Daftarkan <span className="text-shine">Sekolah Anda!</span>
                </h2>
                <p className="mt-5 max-w-xl leading-relaxed text-navy-100/85">
                  Jadwalkan Workshop SPEAK UP &amp; DIGITAL TALENT di sekolah Anda. Tim kami siap membantu menyusun
                  rundown, kebutuhan teknis, dan skema pelaksanaan sesuai agenda sekolah.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                  <a
                    href={waLink("CTA Utama — Hubungi via WhatsApp")}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-flame-500 to-flame-600 px-7 py-4 text-sm font-extrabold text-white shadow-2xl shadow-flame-600/40 transition hover:-translate-y-0.5"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.13c-.25.69-1.46 1.33-2 1.38-.51.05-1.16.08-1.87-.12-.43-.14-.98-.32-1.69-.62-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07S6.78 7.1 7.03 6.83c.25-.27.54-.34.72-.34.18 0 .36 0 .52.01.17.01.39-.06.61.47.23.54.77 1.87.84 2.01.07.14.11.3.02.49-.09.2-.14.32-.27.49-.14.17-.29.37-.41.5-.14.14-.28.29-.12.57.16.27.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.21 1.37.27.14.43.12.59-.07.16-.2.68-.79.86-1.07.18-.27.36-.22.61-.13.25.09 1.57.74 1.84.87.27.14.45.2.51.31.07.11.07.64-.18 1.32Z" />
                    </svg>
                    Hubungi via WhatsApp
                  </a>
                  <a
                    href={IG_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                      <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 3.05A6.75 6.75 0 1 0 18.75 12 6.75 6.75 0 0 0 12 5.25Zm0 11.13A4.38 4.38 0 1 1 16.38 12 4.38 4.38 0 0 1 12 16.38Zm6.99-11.4a1.58 1.58 0 1 1-1.57-1.58 1.58 1.58 0 0 1 1.57 1.58Z" />
                    </svg>
                    Lihat Dokumentasi
                  </a>
                </div>
              </div>

              <div className="w-full rounded-3xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur sm:p-6 lg:p-7">
                <p className="text-center text-[10px] font-extrabold tracking-[0.2em] text-flame-300 uppercase sm:text-left sm:text-[11px]">
                  Informasi &amp; Pendaftaran
                </p>
                <a
                  href={waLink("Kartu Kontak — Telepon/WhatsApp")}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3.5 flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 transition hover:bg-white/15 sm:gap-4 sm:p-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-flame-300 ring-1 ring-white/15 sm:h-11 sm:w-11">
                    <Icon name="phone" className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-wider text-navy-200 uppercase sm:text-[11px]">
                      Telepon / WhatsApp
                    </span>
                    <span className="font-display block truncate text-base font-extrabold text-white sm:text-lg">
                      {PHONE_DISPLAY}
                    </span>
                  </span>
                </a>
                <div className="mt-3">
                  <ReelEmbed fallbackHref={IG_LINK} />
                </div>
                <div className="mt-3 flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 sm:gap-4 sm:p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-flame-300 ring-1 ring-white/15 sm:h-11 sm:w-11">
                    <Icon name="pin" className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-wider text-navy-200 uppercase sm:text-[11px]">Lokasi</span>
                    <span className="font-display block truncate text-base font-extrabold text-white sm:text-lg">
                      Di Sekolah Anda
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-navy-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-3 lg:px-8">
          <div>
            <Logo size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-500">
              Program workshop pengembangan keterampilan komunikasi dan kreativitas digital untuk siswa SD &amp; SMP.
              Speak with Confidence • Create with Creativity • Build Your Positive Digital Identity.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.2em] text-navy-900 uppercase">Navigasi</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-600">
              {[
                ["Tentang", "#tentang"],
                ["Tujuan", "#tujuan"],
                ["Materi", "#materi"],
                ["Metode", "#metode"],
                ["Output", "#output"],
                ["Galeri", "#galeri"],
                ["Keunggulan", "#keunggulan"],
              ].map(([l, h]) => (
                <li key={h}>
                  <a href={h} className="font-medium transition hover:text-flame-600">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.2em] text-navy-900 uppercase">Kontak</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <a href={waLink("Footer")} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 font-semibold transition hover:text-flame-600">
                  <Icon name="phone" className="h-4 w-4 text-navy-500" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={IG_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 font-semibold transition hover:text-flame-600">
                  <Icon name="instagram" className="h-4 w-4 text-navy-500" />
                  Instagram Dokumentasi
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="pin" className="h-4 w-4 text-navy-500" />
                Pelaksanaan di sekolah masing-masing
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-navy-100 py-5 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Workshop SPEAK UP &amp; DIGITAL TALENT — Public Speaking &amp; Positive Branding Student.
        </div>
      </footer>

      {/* Floating WA */}
      <a
        href={waLink("Tombol Melayang WhatsApp")}
        target="_blank"
        rel="noreferrer"
        aria-label="Daftar via WhatsApp"
        className="group fixed right-5 bottom-5 z-50 flex items-center gap-0 overflow-hidden rounded-full bg-[#25D366] py-4 pr-4 pl-4 text-white shadow-2xl shadow-emerald-600/40 transition-all duration-300 hover:gap-2.5 hover:pr-6"
      >
        <span className="max-w-0 overflow-hidden text-sm font-extrabold whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-[12rem] group-hover:opacity-100">
          Daftar Sekarang
        </span>
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.13c-.25.69-1.46 1.33-2 1.38-.51.05-1.16.08-1.87-.12-.43-.14-.98-.32-1.69-.62-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07S6.78 7.1 7.03 6.83c.25-.27.54-.34.72-.34.18 0 .36 0 .52.01.17.01.39-.06.61.47.23.54.77 1.87.84 2.01.07.14.11.3.02.49-.09.2-.14.32-.27.49-.14.17-.29.37-.41.5-.14.14-.28.29-.12.57.16.27.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.21 1.37.27.14.43.12.59-.07.16-.2.68-.79.86-1.07.18-.27.36-.22.61-.13.25.09 1.57.74 1.84.87.27.14.45.2.51.31.07.11.07.64-.18 1.32Z" />
        </svg>
      </a>
    </>
  );
}
