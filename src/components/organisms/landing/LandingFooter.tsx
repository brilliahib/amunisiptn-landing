import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang-kami", label: "Tentang Kami" },
  { href: "#harga", label: "Harga" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#faq", label: "FAQ" },
];

const socialLinks = [
  {
    href: "https://instagram.com/amunisiptn",
    label: "Instagram Amunisi PTN",
    short: "IG",
  },
  {
    href: "https://tiktok.com/@amunisiptn",
    label: "TikTok Amunisi PTN",
    short: "TT",
  },
  {
    href: "https://youtube.com/@amunisiptn",
    label: "YouTube Amunisi PTN",
    short: "YT",
  },
];

export default function LandingFooter() {
  return (
    <footer className="bg-[#EEF4FF] py-16">
      <div className="pad-x">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          {/* Logo + tagline */}
          <div className="flex flex-col items-center gap-6 md:items-start">
            <Link
              href="/"
              aria-label="Amunisi PTN – halaman utama"
              className="inline-block"
            >
              <Image
                src="/images/logo/logo.png"
                alt="Amunisi PTN"
                width={140}
                height={140}
                className="h-auto w-auto"
              />
            </Link>
            <div className="flex w-full items-center gap-2">
              <p className="max-w-xs text-center text-sm text-slate-600 md:text-left">
                Platform try out UTBK-SNBT & UM PTN terlengkap di Indonesia.
              </p>
            </div>
          </div>

          {/* Nav links */}
          <div className="space-y-6">
            <nav aria-label="Footer navigation" className="mt-4 md:mt-0">
              <ul className="flex flex-wrap justify-center gap-x-8 gap-y-6 md:justify-end">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm font-medium text-slate-600 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-2 flex justify-center md:justify-end">
              <div className="text-center md:text-right">
                <p className="font-geist text-lg font-semibold sm:text-xl">
                  <span className="text-primary">Bersama Amunisi, </span>
                  <span className="text-[#1E293B]">Mimpi Kita Terealisasi</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-slate-200" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <p className="text-sm text-slate-600">
            &copy; {new Date().getFullYear()} Amunisi PTN. Hak Cipta Dilindungi.
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ href, label, short }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-semibold text-slate-600 shadow-sm transition-colors hover:bg-blue-50 hover:text-primary"
              >
                {short}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
