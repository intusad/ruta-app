import Image from "next/image";
import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#0b0b0b] text-slate-50 overflow-x-hidden">

      {/* NAVBAR – full RUTA style */}
      <header className="w-full border-b border-[#1c1c1c] bg-[#0b0b0b]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">

          {/* Logo + RUTA Community */}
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
            <a href="/" className="hover:text-[#f5d86b]">Home</a>
            <a href="/what-you-get" className="hover:text-[#f5d86b]">What you get?</a>
            <a href="/rules" className="hover:text-[#f5d86b]">Community rules</a>
          </nav>
        </div>
      </header>

      {/* BACKGROUND – leather */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('/ruta-bg.png')" }}
      />
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/75 to-black/90" />

      {/* CONTENT */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 space-y-10">

          {/* Title */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#cc2d2d] uppercase">
              Legal terms
            </p>

            <h1 className="text-3xl md:text-4xl font-extrabold text-[#f5d86b] leading-tight">
              Terms of Use
            </h1>

            <p className="text-sm text-slate-300">
              These Terms of Use govern your access to and use of the RUTA Community
              platform ("RUTA"). By using RUTA, you agree to these Terms. If you do not
              agree, stop using the platform immediately.
            </p>

            <p className="text-xs text-slate-500">
              Version: 1.0 &nbsp;·&nbsp; Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>

          {/* Terms Sections */}
          <div className="space-y-8 text-sm leading-relaxed text-slate-200">

            {/* 1 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                1. Acceptance of Terms
              </h2>
              <p>
                By creating an account or using RUTA in any capacity, you agree to be
                bound by these Terms of Use. If you do not accept these Terms, do not
                use the platform.
              </p>
              <p>
                You confirm that you are at least 16 years old (minimum required under EU laws).
              </p>
            </section>

            {/* 2 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                2. Description of Service
              </h2>
              <p>
                RUTA is a digital community platform for motorcycle riders. The platform
                allows users to create and share routes, join events, interact with other riders,
                post content, and participate in community activities.
              </p>
              <p>
                RUTA is not a navigation service, emergency system, or a safety authority.
              </p>
            </section>

            {/* 3 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                3. Disclaimer and Limitation of Liability
              </h2>
              <p>RUTA is <strong>not responsible</strong> for any injury, accident, loss, or damage arising from:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>your motorcycle rides</li>
                <li>routes shared by other users</li>
                <li>group rides or meetups</li>
                <li>inaccurate or outdated route information</li>
                <li>actions or statements by other users</li>
                <li>technical issues or downtime</li>
              </ul>
              <p>
                You ride entirely at your own risk. Road conditions, weather, traffic and surface
                hazards can change at any time. Always ride responsibly.
              </p>
            </section>

            {/* 4 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                4. User Responsibilities
              </h2>
              <p>Users agree to:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>follow all applicable laws and traffic rules</li>
                <li>behave respectfully towards others</li>
                <li>avoid dangerous or illegal behavior</li>
                <li>not post harmful, hateful, or inappropriate content</li>
                <li>take responsibility for all content they publish</li>
              </ul>
            </section>

            {/* 5 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                5. User-Generated Content
              </h2>
              <p>
                Users retain ownership of the content they create. However, by posting content on
                RUTA, you grant RUTA a non-exclusive, worldwide license to store, display, and use
                the content for the operation of the platform.
              </p>
              <p>
                RUTA may remove or restrict content that violates these Terms or community rules.
              </p>
            </section>

            {/* 6 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                6. Routes, Events and Safety
              </h2>
              <p>RUTA does not verify route accuracy or conditions.</p>
              <p>
                Participating in rides or events organized through RUTA is entirely your own
                responsibility. RUTA does not organize rides; users do.
              </p>
              <p>
                RUTA is not responsible for any incidents, injuries, or disputes related to
                group rides.
              </p>
            </section>

            {/* 7 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                7. Privacy and Data Protection (GDPR)
              </h2>
              <p>RUTA collects only necessary personal data such as:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>email address</li>
                <li>hashed password</li>
                <li>optional profile data</li>
                <li>usage data for improving the platform</li>
              </ul>
              <p>
                RUTA follows GDPR principles. Users may request deletion or export
                of their data at any time.
              </p>
            </section>

            {/* 8 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                8. Account Suspension or Termination
              </h2>
              <p>
                RUTA may suspend or terminate accounts that violate the Terms, community rules,
                or applicable laws. Severe or repeated violations may result in permanent ban.
              </p>
            </section>

            {/* 9 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                9. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by law, RUTA is not liable for any indirect,
                incidental, special or consequential damages, including loss of data, profits,
                reputation, safety or usability.
              </p>
              <p>
                RUTA is not responsible for accidents, injuries, or death associated with 
                motorcycle riding.
              </p>
            </section>

            {/* 10 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                10. Changes to Terms
              </h2>
              <p>
                RUTA may update these Terms at any time. Continued use of the platform
                after changes means acceptance of the updated Terms.
              </p>
            </section>

            {/* 11 */}
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-50">
                11. Contact
              </h2>
              <p>
                For any questions, issues or legal concerns, you can reach us at:
              </p>
              <p className="text-[#f5d86b] font-semibold">
                support@ruta-community.com
              </p>
              <p className="text-xs text-slate-400">
                (Email placeholder – can be changed anytime)
              </p>
            </section>
          </div>

          {/* Closing line */}
          <div className="pt-6 border-t border-[#272727]">
            <p className="text-sm text-slate-200 font-semibold">
              RUTA isn’t where you scroll.  
              RUTA is where you ride — and where you belong.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
