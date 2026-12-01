"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TicketPackage {
  id: number;
  title: string;
  price: string;
  originalPrice: string;
  discount: string;
  perks: string;
  featured?: boolean;
  image: string;
}

const ticketPackages: TicketPackage[] = [
  {
    id: 1,
    title: "Paket Tryout Starter",
    price: "Rp59.000",
    originalPrice: "Rp75.000",
    discount: "Hemat 21%",
    image: "/images/ticket/starter.png",
    perks:
      "Dapatkan 3 tiket Try Out Premium untuk mencoba kualitas soal, mengukur skor awal, dan mengenali kelemahan sebelum mulai latihan lebih serius. Cocok untuk kamu yang baru ingin mulai persiapan UTBK/UM.",
  },
  {
    id: 2,
    title: "Paket Tryout Ambis",
    price: "Rp115.000",
    originalPrice: "Rp150.000",
    featured: true,
    discount: "Hemat 23%",
    image: "/images/ticket/ambis.png",
    perks:
      "Dapatkan 6 tiket Try Out Premium dengan harga lebih hemat, mencakup semua materi UTBK-SNBT dan simulasi UM-PTN. Ideal untuk latihan rutin dan persiapan intensif menuju UTBK/UM.",
  },
  {
    id: 3,
    title: "Paket Tryout Booster",
    price: "Rp219.000",
    originalPrice: "Rp300.000",
    discount: "Hemat 27%",
    image: "/images/ticket/booster.png",
    perks:
      "Dapatkan 12 tiket Try Out Premium dengan harga hemat untuk latihan intensif mencakup semua materi UTBK-SNBT dan simulasi UM-PTN. Ideal untuk persiapan serius menuju UTBK/UM.",
  },
  {
    id: 4,
    title: "Paket Tryout Ultimate",
    price: "Rp349.000",
    originalPrice: "Rp500.000",
    discount: "Hemat 30%",
    image: "/images/ticket/ultimate.png",
    perks:
      "Dapatkan akses eksklusif ke 20 tiket Try Out Premium, mencakup seluruh materi UTBK-SNBT dan simulasi UM-PTN. Dilengkapi fitur prediksi nilai dan analitik progres mendalam untuk persiapan UTBK/UM yang maksimal.",
  },
];

export default function LandingTicket() {
  return (
    <section
      id="harga"
      className="bg-gradient-to-b from-[#EEF4FF] to-white py-20 md:py-28"
    >
      <div className="pad-x">
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EEF4FF] px-4 py-1.5">
            <span className="text-sm font-bold text-[#004aab]">
              Harga Tiket
            </span>
          </div>
          <h2 className="font-geist text-4xl font-extrabold leading-[1.05] tracking-tight text-[#0a273b] sm:text-5xl lg:text-6xl">
            Pilih Paket Terbaik Untukmu
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#475569] sm:text-lg">
            Beli tiket try out dan mulai persiapan UTBK-SNBT &amp; UM PTN
            sekarang. Semakin banyak, semakin hemat!
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {ticketPackages.map((pkg) => (
            <TicketCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TicketCard({ pkg }: { pkg: TicketPackage }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-xl bg-white text-sm text-gray-900 ring-1 ring-foreground/10">
      <div className="relative h-40 w-full bg-slate-100">
        <img
          src={pkg.image}
          alt={`Ilustrasi ${pkg.title}`}
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3">
          <span className="rounded-full border border-white/40 bg-white/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            Try Out Premium
          </span>
        </div>
        {pkg.featured && (
          <div
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm"
            aria-label="Paket paling populer"
          >
            <Star className="h-3.5 w-3.5" aria-hidden="true" />
            Terpopuler
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <h3 className="mb-3 line-clamp-1 text-[17px] font-bold text-gray-900">
          {pkg.title}
        </h3>

        <div className="mb-4 flex items-end gap-3">
          <p className="text-2xl font-extrabold leading-none text-primary">
            {pkg.price}
          </p>
          <p className="mb-0.5 text-xs text-muted-foreground line-through">
            {pkg.originalPrice}
          </p>
          <span
            className="ml-auto rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary"
          >
            {pkg.discount}
          </span>
        </div>

        <hr className="mb-4 border-gray-100" />
        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
          {pkg.perks}
        </p>

        <div className="mt-auto">
          <Button
            className="mt-auto w-full rounded-md border-0 bg-[#004AAB] font-semibold text-white shadow-none transition-colors animate-none hover:translate-x-0 hover:translate-y-0 hover:bg-[#003B8A] hover:shadow-none active:translate-x-0 active:translate-y-0 active:shadow-none"
            size="lg"
            asChild
          >
            <Link
              href="https://app.amunisiptn.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Beli Sekarang
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
