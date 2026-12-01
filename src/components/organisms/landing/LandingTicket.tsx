"use client";

import Link from "next/link";
import { useState } from "react";
import { Package } from "lucide-react";
import {
  useGetPublicPackages,
  type PublicPackage,
} from "@/http/packages/get-public-packages";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default function LandingTicket() {
  const { data, isPending, isError, refetch } = useGetPublicPackages();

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

        {/* Package list */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isPending ? (
            <div
              className="col-span-full grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              role="status"
              aria-label="Memuat paket try out"
            >
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  aria-hidden="true"
                  className="flex flex-col"
                >
                  <div className="h-48 animate-pulse rounded-lg bg-blue-50 motion-reduce:animate-none md:h-56" />
                  <div className="space-y-4 py-4">
                    <div className="h-5 w-2/3 animate-pulse rounded bg-slate-100" />
                    <div className="flex items-center justify-between">
                      <div className="h-7 w-28 animate-pulse rounded bg-slate-100" />
                      <div className="h-6 w-16 animate-pulse rounded-full bg-blue-50" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                      <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
                      <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
                    </div>
                    <div className="h-10 animate-pulse rounded-md bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="col-span-full py-8 text-center" role="alert">
              <p className="text-sm text-slate-600">
                Paket belum dapat dimuat. Silakan coba lagi.
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="mt-3 text-sm font-semibold text-primary underline underline-offset-4"
              >
                Coba lagi
              </button>
            </div>
          ) : data.data.length === 0 ? (
            <p className="col-span-full py-8 text-center text-sm text-slate-600">
              Belum ada paket try out yang tersedia.
            </p>
          ) : (
            data.data.map((pkg) => <TicketCard key={pkg.id} pkg={pkg} />)
          )}
        </div>
      </div>
    </section>
  );
}

function TicketCard({ pkg }: { pkg: PublicPackage }) {
  const [imageError, setImageError] = useState(false);
  const discountPrice =
    pkg.discount_price !== null && pkg.discount_price < pkg.price
      ? pkg.discount_price
      : null;
  const currentPrice = discountPrice ?? pkg.price;
  const discountPercent =
    discountPrice !== null
      ? Math.round(((pkg.price - discountPrice) / pkg.price) * 100)
      : null;

  return (
    <article className="relative flex h-full flex-col text-sm text-gray-900">
      <div className="relative h-48 w-full overflow-hidden rounded-lg bg-gradient-to-br from-[#004AAB] to-[#1688E8] md:h-56">
        {pkg.thumbnail_url && !imageError ? (
          <img
            src={pkg.thumbnail_url}
            alt={`Ilustrasi ${pkg.name}`}
            className="h-full w-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <Package className="h-12 w-12 text-white/50" strokeWidth={1.5} />
          </div>
        )}
        <div className="absolute left-3 top-3">
          <span className="rounded-full border border-white/40 bg-white/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            Try Out Premium
          </span>
        </div>
        {discountPercent !== null && (
          <div
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm"
            aria-label={`Diskon ${discountPercent} persen`}
          >
            Hemat {discountPercent}%
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col py-4">
        <h3 className="mb-3 line-clamp-1 text-[17px] font-bold text-gray-900">
          {pkg.name}
        </h3>

        <div className="mb-4 flex items-end gap-3">
          <p className="text-2xl font-extrabold leading-none text-primary">
            {formatPrice(currentPrice)}
          </p>
          {discountPrice !== null && (
            <p className="mb-0.5 text-xs text-muted-foreground line-through">
              {formatPrice(pkg.price)}
            </p>
          )}
          <span className="ml-auto rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">
            {pkg.ticket_amount} tiket
          </span>
        </div>

        <hr className="mb-4 border-gray-100" />
        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
          {pkg.description ||
            "Paket try out premium untuk persiapan UTBK-SNBT dan ujian mandiri."}
        </p>

        <div className="mt-auto">
          <Link
            href="https://app.amunisiptn.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full items-center justify-center rounded-md bg-[#004AAB] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#003B8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAB] focus-visible:ring-offset-2"
          >
            Beli Sekarang
          </Link>
        </div>
      </div>
    </article>
  );
}
