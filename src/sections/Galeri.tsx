import { useEffect, useMemo, useState } from "react";
import Reveal, { SectionTitle } from "../components/Reveal";
import Icon from "../components/Icon";
import { cn } from "../utils/cn";

type Item = {
  src: string;
  title: string;
  caption: string;
  cat: "speaking" | "video" | "kreatif" | "showcase";
  span?: string;
};

const CATS = [
  { id: "all", label: "Semua Kegiatan" },
  { id: "speaking", label: "Public Speaking" },
  { id: "video", label: "Video Education" },
  { id: "kreatif", label: "Digital Creative" },
  { id: "showcase", label: "Showcase & Sesi" },
] as const;

const ITEMS: Item[] = [
  {
    src: "/images/gallery-1.jpg",
    title: "Sesi Pembukaan Workshop",
    caption: "Mentor membuka sesi bersama ratusan siswa di aula sekolah.",
    cat: "showcase",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    src: "/images/gallery-6.jpg",
    title: "Praktik Public Speaking",
    caption: "Siswa tampil percaya diri menyampaikan presentasi singkat.",
    cat: "speaking",
  },
  {
    src: "/images/gallery-2.jpg",
    title: "Produksi Video Edukasi",
    caption: "Pengambilan gambar menggunakan smartphone dan ring light.",
    cat: "video",
  },
  {
    src: "/images/gallery-3.jpg",
    title: "Ice Breaking & Games",
    caption: "Suasana interaktif yang mencairkan rasa gugup peserta.",
    cat: "showcase",
  },
  {
    src: "/images/gallery-4.jpg",
    title: "Desain Poster Digital",
    caption: "Siswa menampilkan karya poster hasil desain Canva.",
    cat: "kreatif",
    span: "lg:col-span-2",
  },
  {
    src: "/images/students-phone.jpg",
    title: "Pendampingan Mentor",
    caption: "Mentor praktisi membimbing peserta satu per satu.",
    cat: "kreatif",
  },
  {
    src: "/images/showcase-presentation.jpg",
    title: "Showcase Web Portfolio",
    caption: "Presentasi website portofolio hasil karya siswa.",
    cat: "showcase",
  },
  {
    src: "/images/workshop-content.jpg",
    title: "Kerja Kelompok Konten",
    caption: "Kolaborasi tim menyusun storytelling video edukasi.",
    cat: "video",
  },
  {
    src: "/images/gallery-5.jpg",
    title: "Foto Bersama & Apresiasi",
    caption: "Penutupan workshop dengan apresiasi karya terbaik.",
    cat: "showcase",
    span: "lg:col-span-2",
  },
];

export default function Galeri() {
  const [cat, setCat] = useState<(typeof CATS)[number]["id"]>("all");
  const [open, setOpen] = useState<number | null>(null);

  const list = useMemo(() => (cat === "all" ? ITEMS : ITEMS.filter((i) => i.cat === cat)), [cat]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((v) => (v === null ? v : (v + 1) % list.length));
      if (e.key === "ArrowLeft") setOpen((v) => (v === null ? v : (v - 1 + list.length) % list.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, list.length]);

  const current = open !== null ? list[open] : null;

  return (
    <section id="galeri" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-navy-50/70 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Galeri Kegiatan"
            title={
              <>
                Dokumentasi <span className="text-flame-600">Keseruan Workshop</span> di Sekolah
              </>
            }
            desc="Potret nyata suasana belajar: dari latihan berbicara di depan kelas, produksi video dengan smartphone, hingga showcase karya digital siswa."
          />
        </Reveal>

        {/* Filter */}
        <Reveal delay={80}>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {CATS.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setCat(c.id);
                  setOpen(null);
                }}
                className={cn(
                  "rounded-full px-5 py-2.5 text-[13px] font-bold transition duration-300",
                  cat === c.id
                    ? "bg-gradient-to-r from-navy-800 to-navy-950 text-white shadow-lg shadow-navy-900/25"
                    : "bg-white text-slate-600 ring-1 ring-navy-100 hover:text-navy-900 hover:ring-flame-200",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-10 grid auto-rows-[190px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((it, i) => (
            <Reveal key={it.src + it.title} delay={(i % 4) * 70} className={cn("group", it.span)}>
              <button
                onClick={() => setOpen(i)}
                className="relative h-full w-full overflow-hidden rounded-2xl bg-navy-950 text-left shadow-lg shadow-navy-900/10 ring-1 ring-navy-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/25"
              >
                <img
                  src={it.src}
                  alt={it.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-80 transition group-hover:opacity-95" />
                <span className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white opacity-0 ring-1 ring-white/25 backdrop-blur transition duration-300 group-hover:opacity-100">
                  <Icon name="expand" className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[10px] font-extrabold tracking-[0.18em] text-flame-300 uppercase">
                    {CATS.find((c) => c.id === it.cat)?.label}
                  </p>
                  <p className="mt-1 font-display text-[15px] leading-snug font-bold text-white">{it.title}</p>
                  <p className="mt-1 max-h-0 overflow-hidden text-xs leading-relaxed text-navy-100/85 opacity-0 transition-all duration-500 group-hover:max-h-16 group-hover:opacity-100">
                    {it.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <p className="mt-8 text-center text-sm text-slate-500">
            Klik foto untuk memperbesar · Dokumentasi lengkap tersedia di Instagram kami
          </p>
        </Reveal>
      </div>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-md"
          onClick={() => setOpen(null)}
        >
          <button
            onClick={() => setOpen(null)}
            aria-label="Tutup"
            className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20"
          >
            <Icon name="close" className="h-5 w-5" strokeWidth={2.2} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpen((v) => (v === null ? v : (v - 1 + list.length) % list.length));
            }}
            aria-label="Sebelumnya"
            className="absolute left-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 sm:left-8"
          >
            <Icon name="arrow-right" className="h-5 w-5 rotate-180" strokeWidth={2.2} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpen((v) => (v === null ? v : (v + 1) % list.length));
            }}
            aria-label="Berikutnya"
            className="absolute right-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 sm:right-8"
          >
            <Icon name="arrow-right" className="h-5 w-5" strokeWidth={2.2} />
          </button>

          <figure className="max-h-[86vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={current.src}
              alt={current.title}
              className="max-h-[70vh] w-full rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="mt-5 text-center">
              <p className="text-[10px] font-extrabold tracking-[0.2em] text-flame-400 uppercase">
                {CATS.find((c) => c.id === current.cat)?.label}
              </p>
              <p className="mt-1.5 font-display text-xl font-bold text-white">{current.title}</p>
              <p className="mt-1 text-sm text-navy-200">{current.caption}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
