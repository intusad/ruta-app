import Link from "next/link";

type Feature = {
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    title: "Plan your routes",
    description:
      "Discover new roads, save your favorite rides and share them with your crew.",
  },
  {
    title: "Share your adventures",
    description:
      "Post photos, short stories and moments from the road – all in one place.",
  },
  {
    title: "Meet your people",
    description:
      "Connect with riders from your city or from the other side of the world.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* NAVBAR */}
      <header className="w-full border-b border-slate-800/60">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full border border-sky-400/70 bg-sky-500/10" />
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-300">
              RUTA Community
            </span>
          </div>
          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#how-it-works" className="hover:text-sky-300">
              How it works
            </a>
            <a href="#features" className="hover:text-sky-300">
              Who it is for
            </a>
          </nav>
          <Link
            href="#join"
            className="rounded-full border border-sky-500/70 bg-sky-500/10 px-4 py-1.5 text-sm font-medium text-sky-200 hover:bg-sky-500/20"
          >
            Join beta
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="flex flex-1 items-center">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-10 md:grid-cols-2 md:py-16">
          <div className="flex flex-col justify-center gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-400/80">
              ROUTES. PEOPLE. FREEDOM.
            </p>
            <h1 className="text-3xl font-semibold leading-tight text-slate-50 md:text-4xl lg:text-5xl">
              The global community
              <br />
              for motorcycle lovers.
            </h1>
            <p className="text-sm text-slate-300 md:text-base">
              RUTA Community is a digital garage for riders – a place to share
              routes, photos and stories, meet new people and plan your next
              ride. No membership fees, no nonsense – just you, the bike and the
              community.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#join"
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/40 hover:bg-sky-400"
              >
                Start with the crew
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-slate-600 px-6 py-2 text-sm font-medium text-slate-200 hover:border-sky-400/70 hover:text-sky-200"
              >
                See how it works
              </a>
            </div>
            <p className="text-xs text-slate-400">
              MVP phase · first 10–100 riders · building the core community
            </p>
          </div>

          {/* HERO CARD */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md rounded-3xl border border-slate-700/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-5 shadow-xl shadow-sky-500/10">
              <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
                <span>Live feed</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                  beta
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-3">
                  <p className="font-semibold text-slate-100">
                    Saturday sunrise coffee @ Grossglockner
                  </p>
                  <p className="mt-1 text-slate-300">
                    128 km of curves, riders from 3 countries, view to
                    remember.
                  </p>
                  <p className="mt-2 text-[10px] text-slate-500">
                    #ruride · #sunrise · #touring
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-3">
                  <p className="font-semibold text-slate-100">
                    Night ride across Bavaria
                  </p>
                  <p className="mt-1 text-slate-300">
                    Short after-work loop · 73 km · 4 riders · 0 boredom.
                  </p>
                  <p className="mt-2 text-[10px] text-slate-500">
                    #afterwork · #munich · #night
                  </p>
                </div>
                <div className="rounded-2xl border border-dashed border-slate-700/60 bg-slate-900/40 p-3 text-slate-400">
                  Your next route, photo or story shows up here. 🚀
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="border-t border-slate-800/70 bg-slate-950/70"
      >
        <div className="mx-auto max-w-5xl px-4 py-10 space-y-6">
          <h2 className="text-lg font-semibold text-slate-50">
            What do you get in RUTA Community?
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm"
              >
                <h3 className="mb-2 text-sm font-semibold text-sky-200">
                  {f.title}
                </h3>
                <p className="text-slate-300">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-t border-slate-800/70 bg-slate-950"
      >
        <div className="mx-auto max-w-5xl px-4 py-10 grid gap-6 md:grid-cols-[1.2fr,1fr] items-start">
          <div className="space-y-4 text-sm text-slate-300">
            <h2 className="text-lg font-semibold text-slate-50">
              How will RUTA Community grow?
            </h2>
            <ol className="space-y-3 text-sm">
              <li>
                <span className="font-semibold text-sky-300">1. MVP phase</span>{" "}
                — first 10–100 riders, simple posts (text + photos) and a basic
                feed.
              </li>
              <li>
                <span className="font-semibold text-sky-300">2. Routes</span> —
                maps of rides, saving routes, regional recommendations.
              </li>
              <li>
                <span className="font-semibold text-sky-300">
                  3. Community
                </span>{" "}
                — city/country groups, events, meetups.
              </li>
              <li>
                <span className="font-semibold text-sky-300">
                  4. Monetisation
                </span>{" "}
                — affiliate gear, partners, base app stays free.
              </li>
            </ol>
          </div>
          <div
            id="join"
            className="rounded-3xl border border-sky-500/40 bg-gradient-to-br from-sky-500/20 via-slate-950 to-slate-900 p-5 text-sm shadow-lg shadow-sky-500/30"
          >
            <h3 className="mb-2 text-base font-semibold text-slate-50">
              Want to be among the first?
            </h3>
            <p className="mb-3 text-slate-100">
              Right now RUTA Community is in closed beta. We are looking for
              riders who want to help shape the platform from day one.
            </p>
            <p className="mb-4 text-xs text-slate-200">
              ✉️ Soon this block will become a real signup form (email / auth).
              For now, beta access is manual – core crew, friends and invited
              riders.
            </p>
            <p className="text-[11px] text-slate-300">
              Later this card will be replaced by a proper registration and
              login system (Supabase auth). For now it shows clearly where the
              community entry point will be.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 bg-slate-950">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 md:flex-row">
          <span>© {new Date().getFullYear()} RUTA Community</span>
          <span className="text-[11px]">
            Built with ❤️, coffee and a lot of dreams about the next ride.
          </span>
        </div>
      </footer>
    </main>
  );
}
