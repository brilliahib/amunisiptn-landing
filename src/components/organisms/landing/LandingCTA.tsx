import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingCTA() {
  return (
    <section className="bg-gradient-to-b from-white to-[#EEF4FF] px-4 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-[1.15fr_0.85fr] md:gap-8">
        <div className="relative z-10 flex flex-col items-start justify-center px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <h2 className="font-geist text-4xl font-extrabold leading-tight tracking-tight text-[#0a273b] sm:text-5xl lg:text-6xl">
            Siap masuk PTN impianmu?
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
            Belajar lebih terarah dengan ribuan soal latihan, simulasi try out,
            dan pembahasan lengkap bersama Amunisi PTN.
          </p>

          <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <Button
              size="lg"
              className="w-full border-2 border-primary bg-primary text-white shadow-[4px_4px_0px_0px_#1E293B] hover:bg-primary/90 sm:w-auto"
              asChild
            >
              <Link
                href="https://app.amunisiptn.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Mulai Try Out
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              size="lg"
              className="w-full border-2 border-[#1E293B] bg-white text-[#1E293B] shadow-[4px_4px_0px_0px_#1E293B] hover:bg-[#EEF4FF] sm:w-auto"
              asChild
            >
              <a href="#harga">Lihat Paket Harga</a>
            </Button>
          </div>
        </div>

        <div className="relative flex min-h-72 items-end justify-center px-4 pt-4 sm:min-h-96 md:min-h-full">
          <Image
            src="/assets/mascot-cta.webp"
            alt="Maskot Amunisi PTN mengajak mulai belajar"
            width={1024}
            height={1024}
            sizes="(max-width: 768px) 80vw, 40vw"
            className="relative z-10 h-auto w-[min(82%,24rem)] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
