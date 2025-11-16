import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen flex flex-col bg-[#0b0b0b] text-slate-50 relative overflow-hidden">
      {/* Leather background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-45"
        style={{ backgroundImage: "url('/ruta-bg.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />

      {/* NAVBAR – isti kao na početnoj */}
      <header className="relative z-20 w-full border-b border-[#1c1c1c] bg-[#0b0b0b]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/rutalogo.svg"
              width={36}
              height={36}
              alt="RUTA Logo"
              className="object-contain"
            />
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-200">
              RUTA Community
            </span>
          </Link>
        </div>
      </header>

      {/* CONTENT */}
      <section className="relative z-20 flex-1 flex items-center justify-center px-4 py-8">
        {children}
      </section>
    </main>
  );
}
