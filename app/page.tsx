import Image from "next/image";
import Link from "next/link";

type Feature = {
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    title: "Plan your routes",
    description:
      "Discover new roads, save your favourite rides and share them with your crew.",
  },
  {
    title: "Share your adventures",
    description:
      "Post photos, short stories and moments from the road — all in one place.",
  },
  {
    title: "Meet your people",
    description:
      "Connect with riders from your city or from the other side of the world.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#0b0b0b] text-slate-50">

      {/* NAVBAR */}
      <header className="w-full border-b border-[#1c1c1c] bg-[#0b0b0b]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">

          {/* RUTA LOGO (NAVBAR) */}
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

          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="/what-you-get" className="hover:text-[#f5d86b]">
              What you get?
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#0d0d0d]">
        
        {/* Leather background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: "url('/ruta-bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />

        {/* FIXED CARD */}
        <div className="relative z-10 w-[420px] h-[480px] mx-auto p-8 rounded-3xl bg-[#151515]/92 border border-[#262626] shadow-xl shadow-black/60 text-center flex flex-col items-center pt-10 overflow-y-auto">

          {/* LOGO */}
          <Image
            src="/rutalogo.svg"
            width={70}
            height={70}
            alt="RUTA Logo"
            className="object-contain mb-4"
          />

          {/* SMANJEN NASLOV */}
          <h1 className="text-2xl md:text-3xl font-extrabold leading-tight mb-4">
            <span className="text-[#f5d86b]">
              Your next ride
              <br />
              starts with the crew.
            </span>
          </h1>

          <p className="text-sm text-slate-300 mb-6 px-2">
            RUTA Community is a global home for motorcycle riders — a place to
            connect, share routes and plan your next ride together.
          </p>

          <div className="flex flex-col gap-3 w-full">
            <Link
              href="/auth/signup"
              className="w-full rounded-full border border-[#cc2d2d] bg-[#151515] py-2 text-sm font-semibold text-[#f5d86b] hover:border-[#ff4545] hover:text-[#ffe28a] transition-colors"
            >
              Start with the crew
            </Link>

            <Link
              href="/auth/login"
              className="w-full rounded-full border border-[#cc2d2d]/60 bg-transparent py-2 text-sm font-medium text-slate-200 hover:border-[#cc2d2d] hover:text-white transition-colors"
            >
              Already riding with us?{" "}
              <span className="text-[#f5d86b]">Log in</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="border-t border-[#1f1f1f] bg-[#0b0b0b] py-10">
        <div className="mx-auto max-w-5xl px-4 space-y-6">
          <h2 className="text-lg font-semibold text-slate-50">What do you get?</h2>

          <p className="text-sm text-slate-300">
            RUTA is built for riders who want more than just another app.
            It&apos;s a digital home for people who live the motorcycle life and
            want a real community around it.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-[#262626] bg-[#131313] p-4 text-sm shadow-sm shadow-black/40"
              >
                <h3 className="mb-2 text-sm font-semibold text-[#f5d86b]">{f.title}</h3>
                <p className="text-slate-300">{f.description}</p>
              </div>
            ))}
          </div>

          <div>
            <a
              href="/what-you-get"
              className="inline-flex items-center text-sm font-semibold text-[#f5d86b] hover:text-[#ffe28a]"
            >
              Learn more →
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#1f1f1f] bg-[#0b0b0b]">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 md:flex-row">
          <span>© {new Date().getFullYear()} RUTA Community</span>
          <span className="text-[11px]">Built with ❤️, coffee and a lot of dreams about the next ride.</span>
        </div>
      </footer>

    </main>
  );
}
