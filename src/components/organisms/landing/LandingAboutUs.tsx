import Image from "next/image";

const highlights = [
  "Latihan soal UTBK-SNBT dan ujian mandiri",
  "Simulasi try out untuk mengukur kesiapan",
  "Analitik performa untuk menyusun strategi belajar",
];

export default function LandingAboutUs() {
  return (
    <section
      id="tentang-kami"
      className="bg-gradient-to-b from-white to-[#EEF4FF] py-20 md:py-28"
    >
      <div className="pad-x grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-14">
        <div>
          <span className="inline-flex rounded-full bg-[#EEF4FF] px-4 py-1.5 text-sm font-bold text-[#004aab]">
            Tentang Amunisi PTN
          </span>
          <h2 className="mt-5 max-w-2xl font-geist text-4xl font-extrabold leading-[1.05] tracking-tight text-[#0a273b] sm:text-5xl lg:text-6xl">
            Persiapan PTN yang lebih terarah
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Amunisi PTN membantu calon mahasiswa mempersiapkan UTBK-SNBT dan
            ujian mandiri lewat latihan, simulasi, dan evaluasi belajar dalam
            satu platform.
          </p>
          <ul className="mt-7 space-y-3 text-sm leading-relaxed text-[#334155] sm:text-base">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#004aab]"
                />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center md:justify-end">
          <Image
            src="/assets/mascot-about.webp"
            alt="Maskot Amunisi PTN sedang berpikir"
            width={1280}
            height={1280}
            sizes="(max-width: 768px) 80vw, 40vw"
            className="h-auto w-[min(82%,24rem)] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
