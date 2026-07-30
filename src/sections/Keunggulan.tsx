import Reveal, { SectionTitle } from "../components/Reveal";
import Icon, { IconTile, type IconName } from "../components/Icon";

const MANFAAT = [
  "Meningkatkan soft skill siswa.",
  "Menumbuhkan budaya komunikasi positif.",
  "Mengenalkan literasi digital yang sehat.",
  "Menambah portofolio kegiatan sekolah.",
  "Menghasilkan karya digital siswa yang dapat dipublikasikan.",
];

const UNGGUL: { i: IconName; t: string; d: string }[] = [
  { i: "star", t: "Full Praktik", d: "Minim teori, maksimal aksi nyata." },
  { i: "smartphone", t: "Pakai HP Siswa", d: "Tanpa alat mahal, cukup smartphone." },
  { i: "target", t: "Materi Gen Alpha & Z", d: "Relevan dengan dunia mereka hari ini." },
  { i: "trophy", t: "Output Nyata", d: "Setiap peserta membawa pulang karya." },
  { i: "mentor", t: "Mentor Praktisi", d: "Dibimbing praktisi berpengalaman." },
  { i: "confetti", t: "Interaktif & Seru", d: "Games, challenge, dan showcase." },
];

const AGENDA = ["P5", "ODL", "LDKS", "Class Meeting", "MPLS", "Projek Literasi", "Workshop Sekolah"];

export default function Keunggulan() {
  return (
    <section id="keunggulan" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Manfaat sekolah */}
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 to-navy-950 p-8 shadow-2xl shadow-navy-900/25 sm:p-10">
              <div className="absolute -top-20 -right-16 h-60 w-60 rounded-full bg-flame-600/25 blur-3xl" />
              <div className="relative">
                <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[10px] font-extrabold tracking-[0.2em] text-flame-300 uppercase ring-1 ring-white/15">
                  Manfaat Bagi Sekolah
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Nilai Tambah Nyata untuk Institusi Anda
                </h3>
                <ul className="mt-8 space-y-4">
                  {MANFAAT.map((m) => (
                    <li key={m} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-flame-500/15 text-flame-400 ring-1 ring-flame-400/25">
                        <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                      </span>
                      <span className="text-[15px] leading-relaxed text-navy-100/90">{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Keunggulan */}
          <div>
            <Reveal>
              <SectionTitle
                align="left"
                eyebrow="Keunggulan Program"
                title={
                  <>
                    Mengapa Sekolah Memilih <span className="text-flame-600">Program Ini?</span>
                  </>
                }
              />
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {UNGGUL.map((u, i) => (
                <Reveal key={u.t} delay={i * 60}>
                  <div className="group flex h-full items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-flame-200 hover:shadow-lg">
                    <IconTile name={u.i} />
                    <div>
                      <p className="font-display text-[15px] font-bold text-navy-950">{u.t}</p>
                      <p className="mt-1 text-sm text-slate-500">{u.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="mt-6 rounded-2xl bg-gradient-to-r from-flame-50 to-navy-50 p-6 ring-1 ring-flame-100">
                <p className="text-sm font-bold text-navy-900">Cocok untuk berbagai agenda sekolah:</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {AGENDA.map((a) => (
                    <span key={a} className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-navy-800 shadow-sm ring-1 ring-navy-100">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
