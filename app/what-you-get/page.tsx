import Image from "next/image";
import Link from "next/link";

export default function WhatYouGetPage() {
  return (
    <main className="min-h-screen bg-[#0b0b0b] text-slate-50">

      {/* NAVBAR — identical to homepage */}
      <header className="w-full border-b border-[#1c1c1c] bg-[#0b0b0b]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          
          {/* Logo + name */}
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

          {/* Navbar links */}
          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            <Link href="/" className="hover:text-[#f5d86b]">
              Home
            </Link>
          </nav>
        </div>
      </header>

      {/* CONTENT */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 space-y-8">

          {/* Title */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#cc2d2d] uppercase">
              What you get?
            </p>

            <h1 className="text-3xl md:text-4xl font-extrabold text-[#f5d86b] leading-tight">
              What you get in RUTA Community
            </h1>

            <p className="text-sm text-slate-300">
              RUTA is built for riders who want more than just another app. 
              It’s a digital home for everyone who lives the motorcycle life.
            </p>
          </div>

          {/* ========= SECTIONS ========= */}

          <div className="space-y-8 text-sm leading-relaxed text-slate-200">

            {/* 1 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                1. A place where riders finally belong.
              </h2>
              <p>
                RUTA isn’t just another app. It’s the digital home for everyone
                who lives the motorcycle life — from new riders to seasoned
                wanderers who carry the road in their blood.
              </p>
              <p>
                Here, you don’t have to explain why riding matters. Here, people
                get you. Here, you belong.
              </p>
            </section>

            {/* 2 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                2. A global network of real motorcycle riders.
              </h2>
              <p>
                Meet riders and like-minded people from your city, region, 
                country — and the world. RUTA isn’t a social feed — it’s a 
                global riders’ crew.
              </p>
              <p>
                Whether you ride sport, touring, adventure, naked, custom,
                cruiser or scooter — there’s a place for you.
              </p>
            </section>

            {/* 3 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                3. Create, save and share your routes — effortlessly.
              </h2>
              <p>One platform for:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>planning your rides</li>
                <li>saving favourite routes</li>
                <li>discovering new roads</li>
                <li>regional recommendations</li>
                <li>inviting friends to join you</li>
                <li>building your travel history</li>
              </ul>
              <p>One idea. One click. Instant ride.</p>
            </section>

            {/* 4 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                4. Find your crew — or let your crew find you.
              </h2>
              <p>With RUTA, you can:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>connect with riders who share your style</li>
                <li>see who’s active around you</li>
                <li>join local groups</li>
                <li>create your own mini-community</li>
                <li>build long-lasting friendships</li>
              </ul>
              <p>Roads feel better when you’re not alone.</p>
            </section>

            {/* 5 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                5. Share moments that actually matter.
              </h2>
              <p>
                This isn’t Instagram. No noise. No fake lifestyle. No 
                unrelated content.
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>real roads</li>
                <li>real rides</li>
                <li>real moments</li>
                <li>real people</li>
              </ul>
            </section>

            {/* 6 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                6. Organise meetups, group rides & events.
              </h2>
              <p>
                Whether it’s a charity run, a 300km tour, a weekend adventure 
                or a local gathering — RUTA gives you the tools to make it 
                happen.
              </p>
            </section>

            {/* 7 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                7. Real recommendations — from real riders.
              </h2>
              <p>
                No paid ads. No fake reviews. Only community-verified insights:
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>gear</li>
                <li>tyres</li>
                <li>bikes</li>
                <li>workshops</li>
                <li>destinations</li>
                <li>moto cafés</li>
                <li>scenic spots</li>
              </ul>
            </section>

            {/* 8 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                8. Safety-first features for peace of mind.
              </h2>
              <p>
                RUTA is building safety tools focused on what riders need most:
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>SOS alerts</li>
                <li>live location sharing</li>
                <li>group status checks</li>
                <li>"Stopped but okay" button</li>
                <li>hazard warnings</li>
              </ul>
            </section>

            {/* Closing hook */}
            <div className="pt-4 border-t border-[#272727]">
              <p className="text-sm text-slate-200 font-semibold">
                RUTA isn’t where you scroll.  
                RUTA is where you ride — and where you belong.
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
