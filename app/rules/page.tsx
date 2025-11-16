import Image from "next/image";
import Link from "next/link";

export default function RulesPage() {
  return (
    <main className="min-h-screen bg-[#0b0b0b] text-slate-50">
      {/* NAVBAR – isti stil kao na početnoj */}
      <header className="w-full border-b border-[#1c1c1c] bg-[#0b0b0b]/95 backdrop-blur">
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
          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="/" className="hover:text-[#f5d86b]">
              Home
            </a>
            <a href="/what-you-get" className="hover:text-[#f5d86b]">
              What you get?
            </a>
          </nav>
        </div>
      </header>

      {/* BACKGROUND KOŽA */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('/ruta-bg.png')" }}
      />
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/75 to-black/90" />

      {/* CONTENT */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px  -4 space-y-8">
          {/* Title */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#cc2d2d] uppercase">
              Community rules
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#f5d86b] leading-tight">
              RUTA Community Rules
            </h1>
            <p className="text-sm text-slate-300">
              RUTA Community is a place for riders who want freedom, respect,
              safety and real connection. These rules keep the community clean,
              strong and worth being part of.
            </p>
          </div>

          {/* RULES */}
          <div className="space-y-8 text-sm leading-relaxed text-slate-200">
            {/* 1 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                1. Respect the crew. Always.
              </h2>
              <p>
                No insults, bullying, shaming, provoking or putting people
                down. We respect:
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>every riding style</li>
                <li>every bike – from 50cc to 2000cc</li>
                <li>every nationality, culture and experience level</li>
              </ul>
              <p>
                Brotherhood isn&apos;t a word – it&apos;s behaviour. Treat others the
                way you want to be treated on the road.
              </p>
            </section>

            {/* 2 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                2. No politics. No drama.
              </h2>
              <p>
                RUTA is not a place for politics, ideology, religion or endless
                debates. If it&apos;s not about motorcycles, riding, roads or the
                community – keep it out.
              </p>
              <p>Here we talk about:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>motorcycles</li>
                <li>routes</li>
                <li>gear</li>
                <li>stories</li>
                <li>people</li>
              </ul>
            </section>

            {/* 3 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                3. No spam. No fake content. No algorithm trash.
              </h2>
              <p>Not allowed:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>spam and mass messaging</li>
                <li>scams or misleading offers</li>
                <li>fake profiles</li>
                <li>unrelated ads and random promotions</li>
              </ul>
              <p>
                RUTA is a clean moto platform. Everything that feels like noise
                or abuse will be removed.
              </p>
            </section>

            {/* 4 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                4. Safety first – online and on the road.
              </h2>
              <p>
                We promote responsible riding, clear communication and respect
                for traffic rules. Content that glorifies reckless, dangerous or
                illegal behaviour may be removed.
              </p>
              <p>
                You ride how you want – but don&apos;t encourage others to put
                themselves in danger.
              </p>
            </section>

            {/* 5 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                5. Share real moments, not fake lifestyles.
              </h2>
              <p>RUTA is for real riders and real moments. Allowed:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>your rides, your photos, your stories</li>
                <li>honest experiences and lessons learned</li>
              </ul>
              <p>Not allowed:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>stolen content from other riders without credit</li>
                <li>fake images pretending to be your own rides</li>
                <li>AI-generated bikes shown as real experiences</li>
              </ul>
              <p>Authenticity is the foundation of this community.</p>
            </section>

            {/* 6 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                6. Respect privacy.
              </h2>
              <p>Do not share:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>private information of other riders</li>
                <li>phone numbers, addresses or emails without consent</li>
                <li>screenshots of private chats or closed groups</li>
                <li>
                  license plates or faces without permission (blur if needed)
                </li>
              </ul>
              <p>
                If it&apos;s not your data or your story – ask before you post.
              </p>
            </section>

            {/* 7 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                7. Rides, meetups and events – act like a grown-up.
              </h2>
              <p>
                When you organise or join a ride or event through RUTA,
                you&apos;re responsible for how you behave:
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>be on time</li>
                <li>communicate clearly</li>
                <li>respect the ride leader and the plan</li>
                <li>take care of less experienced riders</li>
                <li>don&apos;t turn every ride into a race</li>
              </ul>
              <p>The ride is not a competition – it&apos;s a shared experience.</p>
            </section>

            {/* 8 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                8. Zero tolerance for discrimination.
              </h2>
              <p>Not allowed, in any form:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>racism</li>
                <li>sexism</li>
                <li>homophobia or hate speech</li>
                <li>national or religious hate</li>
              </ul>
              <p>
                RUTA is a global community. Everyone who behaves with respect is
                welcome.
              </p>
            </section>

            {/* 9 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                9. Recommendations and promotions – always honest.
              </h2>
              <p>
                You can recommend gear, workshops, bikes, tyres, destinations or
                services — but do it because they really deserve it, not because
                you&apos;re hiding paid promotion.
              </p>
              <p>
                Official partnerships and affiliate content will be clearly
                marked by RUTA. Transparency first.
              </p>
            </section>

            {/* 10 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                10. Moderation is simple and fair.
              </h2>
              <p>
                If you break the rules, moderation can take action. Depending on
                the situation, that can mean:
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>a friendly reminder or warning</li>
                <li>temporary suspension</li>
                <li>permanent ban for heavy or repeated abuse</li>
              </ul>
              <p>
                The goal of moderation is not control – it&apos;s protection of
                the community.
              </p>
            </section>

            {/* 11 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                11. Your route, your responsibility.
              </h2>
              <p>
                When you share a route, do it in a way that helps others ride it
                safely. Whenever possible, include:
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>distance and estimated time</li>
                <li>road type and difficulty</li>
                <li>season / best time to ride</li>
                <li>potential hazards (gravel, potholes, animals, traffic)</li>
              </ul>
              <p>
                Poorly described routes can be dangerous. RUTA stands for safety
                on the road.
              </p>
            </section>

            {/* 12 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                12. Be the kind of rider you&apos;re proud to be.
              </h2>
              <p>
                Before you post, comment or organise something, ask yourself:
              </p>
              <p className="italic text-slate-300">
                “Would I say or do this in front of my crew, face to face?”
              </p>
              <p>
                If the answer is no – it doesn&apos;t belong in RUTA Community.
              </p>
            </section>
          </div>

          {/* Closing line */}
          <div className="pt-6 border-t border-[#272727]">
            <p className="text-sm text-slate-200 font-semibold">
              RUTA isn&apos;t where you scroll. RUTA is where you ride — and
              where you belong.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
