import { createFileRoute } from '@tanstack/react-router'
import { ButtonLink, PlainButtonLink } from '@/components/elements/button'
import { Main } from '@/components/elements/main'
import { ArrowNarrowRightIcon } from '@/components/icons/arrow-narrow-right-icon'
import { ChevronIcon } from '@/components/icons/chevron-icon'
import { CallToActionSimple } from '@/components/sections/call-to-action-simple'
import { FAQsTwoColumnAccordion, Faq } from '@/components/sections/faqs-two-column-accordion'
import {
  NavbarLink,
  NavbarLogo,
  NavbarWithLinksActionsAndCenteredLogo,
} from '@/components/sections/navbar-with-links-actions-and-centered-logo'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <NavbarWithLinksActionsAndCenteredLogo
        id="navbar"
        links={
          <>
            <NavbarLink href="#how-it-works">How It Works</NavbarLink>
            <NavbarLink href="#verticals">Industries</NavbarLink>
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
            <ButtonLink href="#contact">Schedule Discovery Call</ButtonLink>
          </>
        }
      />

      <Main>
        {/* Hero */}
        <section id="hero" className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/img/hero-charleston-coffee.png"
              alt="Two professionals meeting over coffee in downtown Charleston"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-olive-950/80 via-olive-950/60 to-olive-950/40" />
          </div>
          <div className="relative max-w-5xl mx-auto px-6 py-28 md:py-40">
            <div className="max-w-2xl">
              <p className="text-olive-300 font-medium mb-4 tracking-wide uppercase text-sm">
                Your AI Concierge for Business
              </p>
              <h1 className="font-display text-4xl md:text-6xl text-white mb-6 leading-tight">
                ElevAIte Your Work.<br />Reclaim Your Life.
              </h1>
              <p className="text-xl text-olive-200 mb-8 leading-relaxed">
                A personal AI concierge for Charleston businesses — handling the busywork, streamlining your operations, and giving you back the time to focus on what actually matters.
              </p>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <ButtonLink href="#contact" size="lg" color="light">
                  Schedule Discovery Call
                </ButtonLink>
                <PlainButtonLink href="#how-it-works" size="lg" color="light">
                  See How It Works <ArrowNarrowRightIcon />
                </PlainButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section id="problem" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-olive-500 font-medium mb-3 tracking-wide uppercase text-sm">
                  The Problem
                </p>
                <h2 className="font-display text-3xl md:text-4xl text-olive-950 dark:text-white mb-6">
                  You Didn't Start Your Business to Drown in Admin
                </h2>
                <div className="text-lg text-olive-700 dark:text-olive-300 space-y-4">
                  <p>
                    You built this to make an impact. To serve customers well. To create something meaningful.
                  </p>
                  <p>
                    But somewhere along the way, the business started running you. Repetitive tasks pile up. Your team burns hours on work that shouldn't take this long.
                  </p>
                  <p>
                    And AI promises to fix everything — except you don't know where to start or who to trust.
                  </p>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src="/img/problem-overwhelmed.png"
                  alt="Business owner overwhelmed by administrative tasks"
                  className="rounded-xl shadow-lg max-w-md w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section id="solution" className="py-20 px-6 bg-olive-50 dark:bg-olive-900/20">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 flex justify-center">
                <img
                  src="/img/solution-elevated.png"
                  alt="Business owner relaxed while AI handles tasks"
                  className="rounded-xl shadow-lg max-w-md w-full"
                />
              </div>
              <div className="order-1 md:order-2">
                <p className="text-olive-500 font-medium mb-3 tracking-wide uppercase text-sm">
                  The Solution
                </p>
                <h2 className="font-display text-3xl md:text-4xl text-olive-950 dark:text-white mb-6">
                  Your Personal AI Concierge
                </h2>
                <div className="text-lg text-olive-700 dark:text-olive-300 space-y-4">
                  <p>
                    Think of us as the concierge at a great hotel — except for your business operations. We learn how your business works, then build intelligent systems that handle the repetitive work for you.
                  </p>
                  <p>
                    Client intake. Scheduling. Document processing. Follow-ups. Communication. The tasks that eat your day — handled automatically, securely, and personally.
                  </p>
                  <p className="font-medium text-olive-950 dark:text-white">
                    Local. Accountable. Invested in your success.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Concierge Service Highlights */}
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto text-center mb-16">
            <p className="text-olive-500 font-medium mb-3 tracking-wide uppercase text-sm">
              What Your AI Concierge Handles
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-olive-950 dark:text-white mb-4">
              We Take Care of the Busywork
            </h2>
            <p className="text-lg text-olive-600 dark:text-olive-400 max-w-2xl mx-auto">
              Every system is custom-built for your specific workflow. Here's what businesses typically hand off to their AI concierge.
            </p>
          </div>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>
              </div>
              <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Client Communication</h3>
              <p className="text-olive-600 dark:text-olive-400">
                Automatic responses, follow-ups, and appointment reminders that feel personal — not robotic.
              </p>
            </div>
            <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>
              </div>
              <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Document Processing</h3>
              <p className="text-olive-600 dark:text-olive-400">
                Intake forms, contracts, and paperwork processed and organized automatically.
              </p>
            </div>
            <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" /></svg>
              </div>
              <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Scheduling & Booking</h3>
              <p className="text-olive-600 dark:text-olive-400">
                Smart scheduling that coordinates calendars, sends confirmations, and handles rescheduling.
              </p>
            </div>
            <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" /></svg>
              </div>
              <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Client Onboarding</h3>
              <p className="text-olive-600 dark:text-olive-400">
                Seamless new client experiences — from first contact to fully set up, without the manual work.
              </p>
            </div>
            <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>
              </div>
              <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Reporting & Insights</h3>
              <p className="text-olive-600 dark:text-olive-400">
                Automated reports and dashboards that surface the data you need without digging through spreadsheets.
              </p>
            </div>
            <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg>
              </div>
              <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Secure & Compliant</h3>
              <p className="text-olive-600 dark:text-olive-400">
                Built with security-first architecture. HIPAA-ready for medical practices, and protected for everyone.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 px-6 bg-olive-50 dark:bg-olive-900/20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-olive-500 font-medium mb-3 tracking-wide uppercase text-sm">
                Simple Process
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-olive-950 dark:text-white mb-4">
                How It Works
              </h2>
              <p className="text-lg text-olive-600 dark:text-olive-400 max-w-2xl mx-auto">
                Getting your AI concierge up and running is straightforward. We handle the complexity so you don't have to.
              </p>
            </div>
            <div className="flex justify-center mb-16">
              <img
                src="/img/how-it-works.png"
                alt="Three step process: Discovery, Build, Launch"
                className="max-w-2xl w-full rounded-xl"
              />
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-olive-950 dark:bg-olive-300 text-white dark:text-olive-950 flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  1
                </div>
                <h3 className="text-xl font-semibold text-olive-950 dark:text-white mb-3">Discovery</h3>
                <p className="text-olive-600 dark:text-olive-400">
                  We meet over coffee to understand your business. What's eating your time? Where are the bottlenecks? No sales pressure — just conversation.
                </p>
              </div>
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-olive-950 dark:bg-olive-300 text-white dark:text-olive-950 flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  2
                </div>
                <h3 className="text-xl font-semibold text-olive-950 dark:text-white mb-3">Custom Build</h3>
                <p className="text-olive-600 dark:text-olive-400">
                  We design and build your AI concierge, tailored to your specific workflow. You're involved throughout — no surprises.
                </p>
              </div>
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-olive-950 dark:bg-olive-300 text-white dark:text-olive-950 flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  3
                </div>
                <h3 className="text-xl font-semibold text-olive-950 dark:text-white mb-3">Launch + Support</h3>
                <p className="text-olive-600 dark:text-olive-400">
                  We deploy, train your team, and provide ongoing support. Your concierge gets smarter over time — and we're always here.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Verticals Section */}
        <section id="verticals" className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-olive-500 font-medium mb-3 tracking-wide uppercase text-sm">
                Industries We Serve
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-olive-950 dark:text-white mb-4">
                Built for Charleston Businesses
              </h2>
              <p className="text-lg text-olive-600 dark:text-olive-400 max-w-2xl mx-auto">
                Every industry has unique workflows. Your AI concierge is custom-built for the way <em>you</em> work.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
                </div>
                <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Medical Practices</h3>
                <p className="text-olive-600 dark:text-olive-400">
                  Patient intake, scheduling, documentation, and HIPAA-compliant communication — all handled by your concierge.
                </p>
              </div>
              <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971Z" /></svg>
                </div>
                <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Law Firms</h3>
                <p className="text-olive-600 dark:text-olive-400">
                  Client onboarding, document processing, case management, and secure communication — automated and compliant.
                </p>
              </div>
              <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819" /></svg>
                </div>
                <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Hospitality</h3>
                <p className="text-olive-600 dark:text-olive-400">
                  Guest communication, booking management, staff coordination, and review management — running while you sleep.
                </p>
              </div>
              <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" /></svg>
                </div>
                <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Fitness & Wellness</h3>
                <p className="text-olive-600 dark:text-olive-400">
                  Client onboarding, program generation, progress tracking, and automated follow-ups — so you can focus on coaching.
                </p>
              </div>
              <div className="bg-olive-50 dark:bg-olive-900/40 p-8 rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-olive-200 dark:bg-olive-800 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" /></svg>
                </div>
                <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Ministry & Nonprofit</h3>
                <p className="text-olive-600 dark:text-olive-400">
                  Volunteer coordination, event management, donor communication, and admin automation — at community-friendly rates.
                </p>
              </div>
              <div className="bg-white dark:bg-olive-900/20 p-8 rounded-xl border-2 border-dashed border-olive-300 dark:border-olive-700 hover:shadow-lg transition-shadow flex flex-col justify-center">
                <h3 className="font-semibold text-olive-950 dark:text-white mb-2 text-lg">Your Business</h3>
                <p className="text-olive-600 dark:text-olive-400 mb-4">
                  If repetitive work is stealing your time, your AI concierge is waiting.
                </p>
                <a href="#contact" className="text-olive-950 dark:text-olive-300 font-medium hover:underline">
                  Let's talk &rarr;
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Why ElevAIte Section */}
        <section id="why-elevaite" className="py-20 px-6 bg-olive-50 dark:bg-olive-900/20">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-olive-500 font-medium mb-3 tracking-wide uppercase text-sm">
                  Why ElevAIte
                </p>
                <h2 className="font-display text-3xl md:text-4xl text-olive-950 dark:text-white mb-8">
                  Not Another AI Vendor.<br />Your Local Partner.
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-olive-200 dark:bg-olive-800 flex items-center justify-center">
                      <svg className="w-5 h-5 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-olive-950 dark:text-white mb-1">Charleston-Based & Accountable</h3>
                      <p className="text-olive-600 dark:text-olive-400">
                        We're your neighbors. We meet in person, shake hands, and answer when you call.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-olive-200 dark:bg-olive-800 flex items-center justify-center">
                      <svg className="w-5 h-5 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-olive-950 dark:text-white mb-1">Security-First Architecture</h3>
                      <p className="text-olive-600 dark:text-olive-400">
                        Cybersecurity expertise on our team. Your data is protected — especially in regulated industries.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-olive-200 dark:bg-olive-800 flex items-center justify-center">
                      <svg className="w-5 h-5 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-olive-950 dark:text-white mb-1">Systems That Grow With You</h3>
                      <p className="text-olive-600 dark:text-olive-400">
                        Production-grade infrastructure from day one. Your concierge scales as your business does.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-olive-200 dark:bg-olive-800 flex items-center justify-center">
                      <svg className="w-5 h-5 text-olive-700 dark:text-olive-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-olive-950 dark:text-white mb-1">Ongoing Partnership</h3>
                      <p className="text-olive-600 dark:text-olive-400">
                        We don't build and leave. Monthly support keeps everything running, optimized, and improving.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src="/img/concierge-desk.png"
                  alt="A warm, inviting concierge workspace"
                  className="rounded-xl shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <FAQsTwoColumnAccordion id="faqs" headline="Questions & Answers">
          <Faq
            id="faq-1"
            question="What exactly is an AI concierge?"
            answer="Think of it like a personal assistant built specifically for your business. It handles the repetitive tasks that eat your day — scheduling, client communication, document processing, follow-ups — so you and your team can focus on the work that actually matters."
          />
          <Faq
            id="faq-2"
            question="What kind of businesses do you work with?"
            answer="We work with Charleston-area small businesses across medical, hospitality, fitness, ministry, law, and nonprofit sectors. If you have repetitive work that's stealing your time, we can likely help."
          />
          <Faq
            id="faq-3"
            question="How long does it take to get set up?"
            answer="Most projects take 2-4 weeks from our first coffee meeting to deployment, depending on complexity. We'll give you a clear timeline after our initial conversation."
          />
          <Faq
            id="faq-4"
            question="Is my data secure?"
            answer="Absolutely. Security is foundational to everything we build. We have cybersecurity expertise on our team and build HIPAA-compliant systems for medical practices. Your data stays protected."
          />
          <Faq
            id="faq-5"
            question="Do I need to be technical?"
            answer="Not at all. That's the whole point. We handle the technical complexity so you can focus on running your business. You don't need to become an AI expert."
          />
          <Faq
            id="faq-6"
            question="What does ongoing support look like?"
            answer="We offer monthly support that includes system monitoring, security updates, optimization based on usage, and development hours for new features. Your concierge gets smarter over time."
          />
        </FAQsTwoColumnAccordion>

        {/* Charleston CTA with aerial image */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/img/charleston-aerial.png"
              alt="Aerial view of Charleston, South Carolina at golden hour"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-olive-950/70" />
          </div>
          <div className="relative max-w-4xl mx-auto px-6 py-20 text-center">
            <p className="text-olive-300 font-medium mb-4 tracking-wide uppercase text-sm">
              Proudly Built in the Holy City
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-white mb-6">
              Charleston Businesses Deserve a Local Partner
            </h2>
            <p className="text-xl text-olive-200 mb-8 max-w-2xl mx-auto">
              From downtown to Mount Pleasant, James Island to Summerville — if you're building something in the Lowcountry, we'd love to help you do it better.
            </p>
          </div>
        </section>

        {/* Call To Action */}
        <CallToActionSimple
          id="contact"
          headline="Ready to Meet Your AI Concierge?"
          subheadline={
            <p>
              Let's grab coffee and talk about what's stealing your focus. No sales pressure — just a conversation about your business and whether an AI concierge makes sense for you.
            </p>
          }
          cta={
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <ButtonLink href="mailto:hello@elevaite.life" size="lg">
                Schedule Discovery Call
              </ButtonLink>
              <PlainButtonLink href="/about" size="lg">
                Learn About Us <ChevronIcon />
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
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#verticals" className="hover:text-white transition-colors">Industries</a>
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
