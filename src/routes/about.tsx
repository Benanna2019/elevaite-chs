import { createFileRoute } from '@tanstack/react-router'
import { ButtonLink, PlainButtonLink } from '@/components/elements/button'
import { Main } from '@/components/elements/main'
import { ChevronIcon } from '@/components/icons/chevron-icon'
import { CallToActionSimple } from '@/components/sections/call-to-action-simple'
import {
  NavbarLink,
  NavbarLogo,
  NavbarWithLinksActionsAndCenteredLogo,
} from '@/components/sections/navbar-with-links-actions-and-centered-logo'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <>
      <NavbarWithLinksActionsAndCenteredLogo
        id="navbar"
        links={
          <>
            <NavbarLink href="/#how-it-works">How It Works</NavbarLink>
            <NavbarLink href="/#verticals">Industries</NavbarLink>
            <NavbarLink href="/about">About</NavbarLink>
          </>
        }
        logo={
          <NavbarLogo href="/">
            <img
              src="/img/logos/elevaite-olive-950.svg"
              alt="elevAIte"
              className="dark:hidden"
              width={85}
              height={28}
            />
            <img
              src="/img/logos/elevaite-white.svg"
              alt="elevAIte"
              className="not-dark:hidden"
              width={85}
              height={28}
            />
          </NavbarLogo>
        }
        actions={
          <>
            <ButtonLink href="/#contact">Schedule Discovery Call</ButtonLink>
          </>
        }
      />

      <Main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/img/charleston-aerial.png"
              alt="Aerial view of Charleston, South Carolina"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-olive-950/75" />
          </div>
          <div className="relative max-w-4xl mx-auto px-6 py-24 md:py-32 text-center">
            <p className="text-olive-300 font-medium mb-4 tracking-wide uppercase text-sm">
              About ElevAIte
            </p>
            <h1 className="font-display text-4xl md:text-5xl text-white mb-6">
              Your Business Deserves a Better Way to Work
            </h1>
            <p className="text-xl text-olive-200 max-w-2xl mx-auto">
              We're a Charleston-based team building AI concierge systems for local businesses — so you can elevate your work and reclaim your life.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-olive-500 font-medium mb-3 tracking-wide uppercase text-sm">
                  Our Story
                </p>
                <h2 className="font-display text-3xl text-olive-950 dark:text-white mb-8">
                  Why We Started ElevAIte
                </h2>
                <div className="text-olive-700 dark:text-olive-300 space-y-4">
                  <p>
                    We've watched Charleston business owners — friends, family, and neighbors — work nights and weekends just to keep up. Brilliant people running great businesses, drowning in admin work that shouldn't take this long.
                  </p>
                  <p>
                    Meanwhile, AI is transforming how work gets done. But for most small businesses, it feels out of reach. The technology is confusing, the vendors are faceless, and the promises sound too good to be true.
                  </p>
                  <p>
                    We started ElevAIte to bridge that gap. We bring enterprise-grade AI capabilities to Charleston small businesses — with the personal attention and accountability that only a local partner can provide.
                  </p>
                  <p>
                    Think of us as the concierge at a great hotel — but for your business operations. We learn how you work, then build intelligent systems that handle the repetitive tasks so you can focus on what matters.
                  </p>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src="/img/hero-charleston-coffee.png"
                  alt="Meeting over coffee in Charleston"
                  className="rounded-xl shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* What We Bring */}
        <section className="py-20 px-6 bg-olive-50 dark:bg-olive-900/20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-olive-500 font-medium mb-3 tracking-wide uppercase text-sm">
                Our Expertise
              </p>
              <h2 className="font-display text-3xl text-olive-950 dark:text-white mb-4">
                What We Bring to the Table
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-olive-900/40 p-8 rounded-xl">
                <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" /></svg>
                </div>
                <h3 className="text-xl font-semibold text-olive-950 dark:text-white mb-4">
                  Deep Technical Expertise
                </h3>
                <ul className="space-y-3 text-olive-600 dark:text-olive-400">
                  <li className="flex items-start gap-2">
                    <span className="text-olive-400 mt-1">&#8226;</span>
                    Production-grade infrastructure (Inngest)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-olive-400 mt-1">&#8226;</span>
                    Cybersecurity-first architecture
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-olive-400 mt-1">&#8226;</span>
                    Experience with regulated industries
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-olive-400 mt-1">&#8226;</span>
                    AI/ML systems that actually work in production
                  </li>
                </ul>
              </div>
              <div className="bg-white dark:bg-olive-900/40 p-8 rounded-xl">
                <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" /></svg>
                </div>
                <h3 className="text-xl font-semibold text-olive-950 dark:text-white mb-4">
                  Local Relationships
                </h3>
                <ul className="space-y-3 text-olive-600 dark:text-olive-400">
                  <li className="flex items-start gap-2">
                    <span className="text-olive-400 mt-1">&#8226;</span>
                    Charleston-based, in-person meetings
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-olive-400 mt-1">&#8226;</span>
                    Real accountability, not support tickets
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-olive-400 mt-1">&#8226;</span>
                    Network across key business sectors
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-olive-400 mt-1">&#8226;</span>
                    Invested in our community's success
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-olive-500 font-medium mb-3 tracking-wide uppercase text-sm">
                The Team
              </p>
              <h2 className="font-display text-3xl text-olive-950 dark:text-white mb-4">
                Small Team. Big Expertise.
              </h2>
              <p className="text-olive-600 dark:text-olive-400 max-w-2xl mx-auto">
                We're a focused team that combines business sense with technical depth — committed to doing right by Charleston businesses.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl text-center">
                <div className="w-24 h-24 rounded-full bg-olive-200 dark:bg-olive-800 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl text-olive-600 dark:text-olive-400">B</span>
                </div>
                <h3 className="text-xl font-semibold text-olive-950 dark:text-white mb-1">Ben</h3>
                <p className="text-olive-500 text-sm mb-4">Co-Founder</p>
                <p className="text-olive-600 dark:text-olive-400 text-sm">
                  Business development, client relationships, and positioning. Previously content engineer at Inngest. Deep roots in Charleston's business and ministry communities.
                </p>
              </div>
              <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl text-center">
                <div className="w-24 h-24 rounded-full bg-olive-200 dark:bg-olive-800 mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-10 h-10 text-olive-600 dark:text-olive-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg>
                </div>
                <h3 className="text-xl font-semibold text-olive-950 dark:text-white mb-1">Technical Partner</h3>
                <p className="text-olive-500 text-sm mb-4">Co-Founder</p>
                <p className="text-olive-600 dark:text-olive-400 text-sm">
                  System architecture, security, and implementation. Cybersecurity specialist with experience building production systems for regulated industries.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How We Work */}
        <section className="py-20 px-6 bg-olive-50 dark:bg-olive-900/20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-olive-500 font-medium mb-3 tracking-wide uppercase text-sm">
                Our Values
              </p>
              <h2 className="font-display text-3xl text-olive-950 dark:text-white">
                How We Work
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-olive-900/40 p-8 rounded-xl text-center">
                <div className="w-16 h-16 rounded-full bg-olive-100 dark:bg-olive-800 mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-8 h-8 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" /></svg>
                </div>
                <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Relationships First</h3>
                <p className="text-olive-600 dark:text-olive-400">
                  We build trust over coffee before we write a line of code. Your success is our reputation.
                </p>
              </div>
              <div className="bg-white dark:bg-olive-900/40 p-8 rounded-xl text-center">
                <div className="w-16 h-16 rounded-full bg-olive-100 dark:bg-olive-800 mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-8 h-8 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>
                </div>
                <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Security by Default</h3>
                <p className="text-olive-600 dark:text-olive-400">
                  Every system we build starts with security. Your data deserves protection, not afterthoughts.
                </p>
              </div>
              <div className="bg-white dark:bg-olive-900/40 p-8 rounded-xl text-center">
                <div className="w-16 h-16 rounded-full bg-olive-100 dark:bg-olive-800 mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-8 h-8 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>
                </div>
                <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Outcomes Over Features</h3>
                <p className="text-olive-600 dark:text-olive-400">
                  We measure success by time reclaimed and problems solved — not technical complexity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Charleston Pride */}
        <section className="py-20 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-olive-500 font-medium mb-3 tracking-wide uppercase text-sm">
              Local Pride
            </p>
            <h2 className="font-display text-3xl text-olive-950 dark:text-white mb-6">
              Proudly Built in the Holy City
            </h2>
            <p className="text-lg text-olive-600 dark:text-olive-400 mb-4">
              Charleston has a business community unlike anywhere else. Tight-knit, referral-driven, and built on trust. We're honored to serve the entrepreneurs and business leaders who make this city special.
            </p>
            <p className="text-lg text-olive-600 dark:text-olive-400">
              From downtown to Mount Pleasant, James Island to Summerville — if you're building something in the Lowcountry, we'd love to help you do it better.
            </p>
          </div>
        </section>

        {/* Call To Action */}
        <CallToActionSimple
          id="contact"
          headline="Let's Grab Coffee"
          subheadline={
            <p>
              We'd love to hear about your business and what challenges you're facing. No pitch — just a conversation to see if your AI concierge can help.
            </p>
          }
          cta={
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <ButtonLink href="mailto:hello@elevaite.life" size="lg">
                Schedule Discovery Call
              </ButtonLink>
              <PlainButtonLink href="/#how-it-works" size="lg">
                See How It Works <ChevronIcon />
              </PlainButtonLink>
            </div>
          }
        />
      </Main>

      <footer id="footer" className="bg-olive-950 text-white py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <img
            src="/img/logos/elevaite-white.svg"
            alt="elevAIte"
            className="mx-auto mb-4"
            width={85}
            height={28}
          />
          <p className="text-olive-400 mb-4">
            Your AI Concierge for Business
          </p>
          <p className="text-olive-500 text-sm mb-6">
            Proudly built in the Holy City &middot; Charleston, SC
          </p>
          <div className="flex justify-center gap-6 text-olive-400 text-sm">
            <a href="/about" className="hover:text-white transition-colors">About</a>
            <a href="/#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="/#verticals" className="hover:text-white transition-colors">Industries</a>
            <a href="mailto:hello@elevaite.life" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-olive-700 text-sm mt-8">
            &copy; 2026 ElevAIte. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  )
}
