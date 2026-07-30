import Reveal, { SectionTitle } from "../components/Reveal";
import { IconTile, type IconName } from "../components/Icon";

const GOALS: { title: string; desc: string; icon: IconName }[] = [
  {
    title: "Percaya Diri Berbicara",
    desc: "Meningkatkan rasa percaya diri siswa dalam berbicara di depan umum.",
    icon: "mic",
  },
  {
    title: "Komunikasi Efektif",
    desc: "Melatih kemampuan komunikasi yang efektif, runtut, dan menarik.",
    icon: "chat",
  },
  {
    title: "Personal Branding",
    desc: "Mengenalkan konsep personal branding sejak usia sekolah.",
    icon: "star",
  },
  {
    title: "Konten Edukatif",
    desc: "Mengajarkan siswa membuat konten edukatif yang positif.",
    icon: "document",
  },
  {
    title: "Kreativitas Digital",
    desc: "Mengembangkan kreativitas siswa melalui berbagai media digital.",
    icon: "sparkles",
  },
  {
    title: "Portofolio Digital",
    desc: "Menghasilkan portofolio digital sebagai dokumentasi prestasi siswa.",
    icon: "briefcase",
  },
  {
    title: "Media Sosial Positif",
    desc: "Mengedukasi penggunaan media sosial secara positif dan produktif.",
    icon: "share",
  },
  {
    title: "Siswa Inspiratif",
    desc: "Membangun citra positif dan menjadi siswa yang menginspirasi.",
    icon: "lightbulb",
  },
];

export default function Tujuan() {
  return (
    <section id="tujuan" className="relative overflow-hidden bg-navy-950 py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-96 w-[46rem] -translate-x-1/2 rounded-full bg-navy-600/30 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-flame-600/20 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionTitle
            light
            eyebrow="Tujuan Program"
            title={
              <>
                Delapan Kompetensi yang <span className="text-flame-400">Kami Bangun</span>
              </>
            }
            desc="Setiap sesi dirancang untuk mencapai tujuan pembelajaran yang jelas dan terukur bagi setiap peserta."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GOALS.map((g, i) => (
            <Reveal key={g.title} delay={i * 60}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-flame-500/40 hover:bg-white/[0.08]">
                <IconTile name={g.icon} variant="dark" size="lg" className="group-hover:scale-105" />
                <h3 className="mt-5 font-display text-base font-bold text-white">{g.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-200/75">{g.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
