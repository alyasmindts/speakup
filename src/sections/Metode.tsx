import Reveal, { SectionTitle } from "../components/Reveal";
import Icon, { IconTile, type IconName } from "../components/Icon";

const METODE: { t: string; i: IconName }[] = [
  { t: "Learning by Doing", i: "hammer" },
  { t: "Project Based Learning", i: "target" },
  { t: "Interactive Games", i: "gamepad" },
  { t: "Ice Breaking", i: "snowflake" },
  { t: "Challenge", i: "flag" },
  { t: "Presentasi", i: "mic" },
  { t: "Praktik Langsung", i: "smartphone" },
  { t: "Showcase Project", i: "star" },
];

const PESERTA: { title: string; detail: string; icon: IconName }[] = [
  { title: "Siswa SD", detail: "Kelas 5 – 6", icon: "graduation" },
  { title: "Siswa SMP", detail: "Kelas 7 – 9", icon: "school" },
  { title: "Minimal Peserta", detail: "50 Siswa", icon: "users" },
  { title: "Lokasi Pelaksanaan", detail: "Di Sekolah Masing-Masing", icon: "pin" },
];

export default function Metode() {
  return (
    <section id="metode" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionTitle
              align="left"
              eyebrow="Metode Pembelajaran"
              title={
                <>
                  Belajar Sambil <span className="text-flame-600">Berkarya</span>, Bukan Sekadar Teori
                </>
              }
              desc="Suasana workshop dirancang interaktif dan menyenangkan sehingga siswa tidak merasa sedang “diajar”, melainkan sedang berkreasi bersama."
            />
            <div className="mt-8 grid grid-cols-2 gap-3">
              {METODE.map((m, i) => (
                <Reveal key={m.t} delay={i * 50}>
                  <div className="group flex items-center gap-3 rounded-2xl border border-navy-100 bg-white px-4 py-3.5 shadow-sm transition hover:-translate-y-1 hover:border-flame-200 hover:shadow-lg">
                    <IconTile name={m.i} size="sm" />
                    <span className="text-[13px] leading-tight font-bold text-navy-900">{m.t}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-navy-200/60 to-flame-200/50 blur-2xl" />
              <div className="relative grid gap-4">
                <img
                  src="/images/workshop-content.jpg"
                  alt="Suasana praktik workshop digital siswa"
                  className="h-72 w-full rounded-3xl object-cover shadow-2xl shadow-navy-900/20"
                  loading="lazy"
                />
                <div className="grid grid-cols-2 gap-4">
                  <img
                    src="/images/showcase-presentation.jpg"
                    alt="Showcase project siswa"
                    className="h-44 w-full rounded-3xl object-cover shadow-xl shadow-navy-900/15"
                    loading="lazy"
                  />
                  <div className="grid place-items-center rounded-3xl bg-gradient-to-br from-navy-900 to-navy-950 p-6 text-center shadow-xl">
                    <div>
                      <p className="font-display text-4xl font-black text-flame-400">100%</p>
                      <p className="mt-2 text-[11px] font-bold tracking-[0.15em] text-navy-200 uppercase">
                        Praktik &amp; Showcase
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Sasaran peserta */}
        <Reveal delay={80}>
          <div className="mt-20 rounded-3xl border border-navy-100 bg-white p-8 shadow-xl shadow-navy-900/5 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-extrabold tracking-[0.2em] text-flame-600 uppercase">Sasaran Peserta</span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">
                  Dirancang untuk Generasi Alpha &amp; Gen Z
                </h3>
              </div>
              <p className="max-w-sm text-sm text-slate-500">
                Materi disesuaikan dengan jenjang peserta, mulai dari bahasa penyampaian hingga tingkat kesulitan proyek.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PESERTA.map((p, i) => (
                <Reveal key={p.title} delay={i * 70}>
                  <div className="group h-full rounded-2xl bg-gradient-to-br from-navy-50 to-white p-6 ring-1 ring-navy-100 transition hover:-translate-y-1 hover:ring-flame-200">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-navy-800 to-navy-950 text-flame-300 shadow-lg shadow-navy-900/20 transition group-hover:scale-105">
                      <Icon name={p.icon} className="h-[22px] w-[22px]" />
                    </div>
                    <p className="mt-4 text-[11px] font-bold tracking-[0.15em] text-slate-500 uppercase">{p.title}</p>
                    <p className="mt-1 font-display text-lg font-extrabold text-navy-950">{p.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
