import Reveal, { SectionTitle } from "../components/Reveal";

const LEFT = [
  { title: "Lebih Banyak Menonton", desc: "Siswa menghabiskan waktu sebagai penonton konten, bukan pencipta karya." },
  { title: "Minim Rasa Percaya Diri", desc: "Grogi dan takut salah saat harus berbicara di depan kelas maupun umum." },
  { title: "Belum Punya Portofolio", desc: "Prestasi dan karya siswa tidak terdokumentasi secara digital." },
];

const RIGHT = [
  { title: "Komunikasi & Public Speaking", desc: "Berani tampil, menyampaikan ide dengan runtut, jelas, dan meyakinkan." },
  { title: "Kreativitas Digital", desc: "Mampu memproduksi konten edukatif: video, poster, dan storytelling." },
  { title: "Identitas Digital Positif", desc: "Personal branding sehat serta portofolio online yang membanggakan." },
];

function Bullet({ index, title, desc, tone }: { index: number; title: string; desc: string; tone: "dark" | "flame" }) {
  return (
    <li className="flex gap-4">
      <span
        className={
          tone === "dark"
            ? "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-sm font-extrabold text-white ring-1 ring-white/20"
            : "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/20 text-sm font-extrabold text-white ring-1 ring-white/30"
        }
      >
        {index}
      </span>
      <div>
        <p className="font-display text-[15px] font-bold text-white">{title}</p>
        <p className={tone === "dark" ? "mt-1 text-sm leading-relaxed text-navy-200/80" : "mt-1 text-sm leading-relaxed text-flame-50/90"}>
          {desc}
        </p>
      </div>
    </li>
  );
}

export default function Problem() {
  return (
    <section id="tentang" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Latar Belakang"
            title={
              <>
                Realita vs Kebutuhan: <span className="text-flame-600">Mengubah Pengguna Menjadi Kreator</span>
              </>
            }
            desc="Teknologi digital membuka peluang besar bagi siswa untuk belajar, berkarya, dan berprestasi. Namun masih banyak siswa yang belum mampu memanfaatkan media digital secara positif."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal delay={60}>
            <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 to-navy-950 p-8 shadow-2xl shadow-navy-950/20 sm:p-10">
              <div className="absolute -top-16 -right-10 h-56 w-56 rounded-full bg-navy-600/40 blur-3xl" />
              <div className="relative">
                <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[10px] font-extrabold tracking-[0.2em] text-navy-200 uppercase ring-1 ring-white/15">
                  Realita Saat Ini
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white">Sekadar Pengguna Gadget</h3>
                <ul className="mt-7 space-y-6">
                  {LEFT.map((it, i) => (
                    <Bullet key={it.title} index={i + 1} title={it.title} desc={it.desc} tone="dark" />
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-flame-500 to-flame-700 p-8 shadow-2xl shadow-flame-600/25 sm:p-10">
              <div className="absolute -right-10 -bottom-16 h-56 w-56 rounded-full bg-flame-300/40 blur-3xl" />
              <div className="relative">
                <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-[10px] font-extrabold tracking-[0.2em] text-white uppercase ring-1 ring-white/30">
                  Kebutuhan Kompetensi Abad 21
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white">Menjadi Kreator Berkarya</h3>
                <ul className="mt-7 space-y-6">
                  {RIGHT.map((it, i) => (
                    <Bullet key={it.title} index={i + 1} title={it.title} desc={it.desc} tone="flame" />
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-8 grid items-center gap-8 overflow-hidden rounded-3xl border border-navy-100 bg-white p-3 shadow-xl shadow-navy-900/5 lg:grid-cols-[0.9fr_1.1fr]">
            <img
              src="/images/students-phone.jpg"
              alt="Siswa membuat konten digital bersama mentor"
              className="h-64 w-full rounded-2xl object-cover lg:h-full"
              loading="lazy"
            />
            <div className="p-6 lg:p-10">
              <h3 className="font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">
                Solusi: Workshop Praktik Menuju Kreator Digital Pelajar
              </h3>
              <p className="mt-4 leading-relaxed text-slate-600">
                Program workshop interaktif berbasis <strong className="text-navy-900">Learning by Doing</strong> dan{" "}
                <strong className="text-navy-900">Project Based Learning</strong> untuk siswa minimal 50 peserta yang
                dilaksanakan langsung di sekolah Anda. Setiap peserta menghasilkan karya nyata yang dapat langsung
                dipublikasikan.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { n: "1", t: "Public Speaking" },
                  { n: "2", t: "Digital Content" },
                  { n: "3", t: "Personal Branding" },
                ].map((s) => (
                  <div key={s.n} className="flex items-center gap-3 rounded-2xl bg-navy-50 px-4 py-3 ring-1 ring-navy-100">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-flame-500 text-sm font-extrabold text-white">
                      {s.n}
                    </span>
                    <span className="text-sm font-bold text-navy-900">{s.t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
