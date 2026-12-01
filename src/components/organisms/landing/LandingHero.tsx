import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import KpiCounter from "./KpiCounter";

export default function LandingHero() {
  return (
    <section
      id="beranda"
      className="relative flex h-[120vh] w-full flex-col items-center justify-start overflow-hidden bg-white px-4 pt-20 pb-6 text-center sm:pt-[120px] sm:pb-12"
    >
      <Image
        src="/assets/bg-ptn.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="rounded-b-[3rem] object-cover object-bottom"
      />
      <div className="relative z-10 flex min-h-0 w-full flex-1 flex-col items-center gap-3 py-3 sm:gap-6 sm:py-0">
        <h1 className="w-full max-w-5xl font-geist text-5xl font-extrabold leading-[1.05] tracking-[-1.5px] text-[#0a273b] sm:text-6xl sm:tracking-[-3px] lg:text-[88px] lg:leading-[96px]">
          Bersama Amunisi Mimpi Kita Terealisasi
        </h1>
        <p className="max-w-3xl text-base text-muted-foreground sm:text-lg md:text-xl">
          Persiapkan UTBK-SNBT dan UM PTN kamu bersama Amunisi PTN. Ribuan soal
          latihan, simulasi try out real-time, pembahasan video lengkap, dan
          analitik performa untuk strategi lolos PTN impianmu.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            className="rounded-full border-2 border-primary bg-primary text-white hover:bg-primary/90"
            asChild
          >
            <Link
              href="https://app.amunisiptn.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Gabung Sekarang
            </Link>
          </Button>
          <Button
            size="lg"
            className="rounded-full border-2 border-[#1E293B] bg-[#1E293B] text-white hover:bg-[#29384f]"
            asChild
          >
            <Link
              href="https://instagram.com/amunisiptn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ikuti Kami
            </Link>
          </Button>
        </div>
        <div className="relative flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center pb-40 sm:block sm:pb-0">
          <Image
            src="/assets/mascot.webp"
            alt="Maskot Amunisi PTN"
            width={640}
            height={640}
            priority
            className="mx-auto h-full max-h-full w-auto max-w-full object-contain"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 grid w-full grid-cols-2 gap-3 sm:inset-0 sm:block">
            {[
              {
                value: 4900,
                suffix: "+",
                label: "Followers Aktif",
                position: "sm:left-0 sm:top-1/4 sm:-rotate-6",
              },
              {
                value: 1000,
                suffix: "+",
                label: "Siswa Lolos PTN",
                position: "sm:right-0 sm:top-1/3 sm:rotate-6",
              },
              {
                value: 30,
                suffix: "+",
                label: "PTN Tersedia",
                position: "sm:bottom-0 sm:right-0 sm:rotate-3",
              },
              {
                value: 100,
                suffix: "%",
                label: "Online",
                position: "sm:bottom-0 sm:left-0 sm:-rotate-3",
              },
            ].map(({ value, suffix, label, position }) => (
              <div
                key={label}
                className={`flex w-full flex-col rounded-2xl border-2 border-[#1E293B] bg-white/95 px-4 py-3 text-left shadow-[3px_3px_0px_0px_#1E293B] sm:absolute sm:w-auto sm:min-w-60 sm:px-7 sm:py-4 sm:shadow-[4px_4px_0px_0px_#1E293B] ${position}`}
              >
                <span className="font-rubik text-3xl font-black text-primary sm:text-4xl">
                  <KpiCounter value={value} suffix={suffix} />
                </span>
                <span className="text-sm font-semibold text-[#1E293B] sm:text-base">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
