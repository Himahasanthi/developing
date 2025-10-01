// src/app/page.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import StarsCanvas from '@/components/Stars'
import SectionHeading from '@/components/SectionHeading'
import ImageCard from '@/components/Imagecard'
import { fadeUp, stagger } from '@/components/anim'

const nav = [
  { id: 'hero', label: 'Home' },
  { id: 'trends', label: 'Trends' },
  { id: 'ux', label: 'UX & Accessibility' },
  { id: 'performance', label: 'Performance & SEO' },
  { id: 'designsystem', label: 'Design System' },
  { id: 'motion3d', label: 'Motion & 3D' },
  { id: 'work', label: 'Case Studies' },
  { id: 'contact', label: 'Contact' },
]

export default function Page(){
  const [scrolled, setScrolled] = useState(false)
  useEffect(()=>{
    const onScroll=()=>setScrolled(window.scrollY>10)
    onScroll(); window.addEventListener('scroll', onScroll)
    return ()=>window.removeEventListener('scroll', onScroll)
  },[])

  return (
    <>
      {/* Sticky Nav */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled?'backdrop-blur-2xl bg-black/50 border-b border-white/20 shadow-2xl':''}`}>
        <div className="container flex items-center justify-between py-5">
          <Link href="#hero" className="font-bold text-2xl tracking-tight group relative">
            <span className="text-gradient bg-gradient-to-r from-brand-400 via-brand-500 to-accent-400 bg-clip-text text-transparent">Trend</span> 
            <span className="text-white/90 group-hover:text-white transition-all duration-300 ml-1">Dev</span>
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-400 to-accent-400 group-hover:w-full transition-all duration-500"></div>
          </Link>
          <nav className="hidden md:flex gap-10 text-sm font-medium">
            {nav.map((n, index)=>(
              <a key={n.id} href={`#${n.id}`} className="text-white/70 hover:text-white transition-all duration-300 hover:scale-105 relative group" style={{animationDelay: `${index * 0.1}s`}}>
                {n.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-400 to-accent-400 group-hover:w-full transition-all duration-500"></span>
              </a>
            ))}
          </nav>
          <a href="#contact" className="hidden md:inline-block group relative rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 transition-all duration-300 px-8 py-3 text-sm font-semibold text-white shadow-xl hover:shadow-glow hover:scale-105 overflow-hidden">
            <span className="relative z-10">Start a Project</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
        </div>
      </header>

      {/* 1) HERO */}
      <section id="hero" className="relative min-h-[80vh] flex items-center overflow-hidden pt-24">
        <StarsCanvas />
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20"></div>
        {/* Decorative elements */}
        <div className="absolute top-1/4 left-10 w-32 h-32 bg-gradient-to-br from-brand-400/10 to-transparent rounded-full blur-2xl animate-float"></div>
        <div className="absolute bottom-1/4 right-20 w-24 h-24 bg-gradient-to-br from-accent-400/10 to-transparent rounded-full blur-2xl animate-float-delayed"></div>
        <div className="container relative z-10">
          <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-6xl">
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full glass text-sm font-medium text-brand-300 backdrop-blur-sm animate-fade-in-up">
                <span className="w-2 h-2 bg-brand-400 rounded-full mr-3 animate-pulse-slow"></span>
                Available for new projects
                <div className="ml-3 w-2 h-2 bg-green-400 rounded-full animate-glow"></div>
              </span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
              Websites for{' '}
              <span className="text-gradient bg-gradient-to-r from-brand-400 via-brand-500 to-accent-400 bg-clip-text text-transparent relative">
                today&apos;s buyers
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-400/20 to-accent-400/20 blur-xl opacity-50"></div>
              </span>
              : fast, beautiful, measurable.
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-8 text-xl md:text-2xl text-white/85 leading-relaxed max-w-4xl font-light">
              We design and build conversion-ready websites on Next.js with performance engineering,
              modern motion, and CRO baked in — aligned to 2025 customer journeys across search, social, and paid.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-12 flex flex-col sm:flex-row gap-4">
              <a href="#work" className="group relative rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 px-8 py-4 text-lg font-semibold text-white shadow-2xl hover:shadow-glow transition-all duration-300 hover:scale-105 overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  See Case Studies
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
              <a href="#contact" className="group glass rounded-2xl border border-white/20 hover:border-white/40 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-glow">
                <span className="group-hover:text-brand-300 transition-colors flex items-center gap-2">
                  Get a Quote
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </span>
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-16 flex flex-wrap items-center gap-8 text-sm text-white/70">
              <div className="flex items-center gap-3 group">
                <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse-slow"></div>
                <span className="group-hover:text-white transition-colors">Performance First</span>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-pulse-slow" style={{animationDelay: '0.5s'}}></div>
                <span className="group-hover:text-white transition-colors">Conversion Optimized</span>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse-slow" style={{animationDelay: '1s'}}></div>
                <span className="group-hover:text-white transition-colors">Modern Stack</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute inset-x-0 bottom-8 flex justify-center">
          <motion.a href="#trends" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} className="group">
            <div className="flex flex-col items-center gap-2 text-white/60 group-hover:text-white transition-all duration-300">
              <span className="text-sm font-medium">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center group-hover:border-white/50 transition-colors">
                <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce group-hover:bg-white/80"></div>
              </div>
            </div>
          </motion.a>
        </div>
      </section>

      {/* 2) TRENDS OVERVIEW */}
      <section id="trends" className="section-padding">
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true, margin:'-120px' }} className="max-w-7xl mx-auto">
            <SectionHeading
              title="Current web build trends that actually move metrics"
              kicker="2025 Playbook"
              desc="Beyond aesthetics: the most effective sites are composable, analytics-aware, and relentlessly fast. Here's what we implement by default."
            />
            <motion.div variants={fadeUp} className="mt-20 grid md:grid-cols-3 gap-8">
              <div className="group glass-premium rounded-3xl p-10 hover:scale-105 transition-all duration-500 hover:shadow-glow relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg group-hover:shadow-glow transition-all duration-300">
                      <span className="text-white font-bold text-xl">1</span>
                    </div>
                    <div className="text-brand-300 font-bold text-xl">Composable architectures</div>
                  </div>
                  <p className="text-white/85 leading-relaxed mb-6 text-lg">
                  Ship modular sections and tokens that scale. Content teams iterate in minutes, not sprints. 
                  We wire MDX/CMS with guardrails so brand and performance stay intact even as content grows.
                </p>
                  <div className="flex items-center gap-3 text-sm text-green-400 font-semibold">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>Outcome: faster landing page experimentation and higher shipping cadence.</span>
                  </div>
                </div>
              </div>
              <div className="group glass-premium rounded-3xl p-10 hover:scale-105 transition-all duration-500 hover:shadow-glow relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center shadow-lg group-hover:shadow-glow transition-all duration-300">
                      <span className="text-white font-bold text-xl">2</span>
                    </div>
                    <div className="text-brand-300 font-bold text-xl">Intent-driven storytelling</div>
                  </div>
                  <p className="text-white/85 leading-relaxed mb-6 text-lg">
                  Hero → Proof → Path sequencing, social proof above the fold, and contextual CTAs tuned to traffic source (search vs paid vs referral).
                </p>
                  <div className="flex items-center gap-3 text-sm text-green-400 font-semibold">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                    <span>Outcome: increased CTR, better lead quality, lower CPA on paid.</span>
                  </div>
                </div>
              </div>
              <div className="group glass-premium rounded-3xl p-10 hover:scale-105 transition-all duration-500 hover:shadow-glow relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-glow transition-all duration-300">
                      <span className="text-white font-bold text-xl">3</span>
                    </div>
                    <div className="text-brand-300 font-bold text-xl">Performance by design</div>
                  </div>
                  <p className="text-white/85 leading-relaxed mb-6 text-lg">
                  Edge-rendered pages, image pipelines, and motion that respects Core Web Vitals. 
                  We target sub-1s LCP on primary templates — even on mobile networks.
                </p>
                  <div className="flex items-center gap-3 text-sm text-green-400 font-semibold">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                    <span>Outcome: improved rankings, engagement, and funnel velocity.</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 grid md:grid-cols-3 gap-6">
              <ImageCard
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1400&auto=format&fit=crop"
                alt="Abstract data viz"
                title="Data-backed prioritization"
                subtitle="We plan releases around measurable KPIs, not opinions."
              />
              <ImageCard
                src="https://images.unsplash.com/photo-1551281044-8c5e84216e4b?q=80&w=1400&auto=format&fit=crop"
                alt="Design process"
                title="Design to build without translation"
                subtitle="Tokens, components, and accessibility baked into the design system."
              />
              <ImageCard
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop"
                alt="Laptop code"
                title="Runtime simplicity"
                subtitle="Less JS, smarter routing, predictable caching — fewer moving parts."
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3) UX & ACCESSIBILITY */}
      <section id="ux" className="py-24">
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true }}>
            <SectionHeading
              kicker="Human-centered"
              title="UX and accessibility that reduce friction — and bounce"
              desc="We obsess over clarity, keyboard flows, and comprehension so users know what to do next in under 5 seconds."
            />
            <motion.div variants={fadeUp} className="mt-10 grid lg:grid-cols-2 gap-8">
              <div className="glass rounded-2xl p-6">
                <h3 className="font-medium">Clarity first</h3>
                <p className="opacity-80 mt-2">
                  Headlines written for user jobs-to-be-done, not internal jargon. 
                  We use contrast ratios ≥ 4.5:1, readable line lengths, and descriptive CTAs that set clear expectations.
                </p>
                <ul className="mt-4 list-disc pl-5 opacity-80 space-y-2">
                  <li>Keyboard-navigable menus and modals</li>
                  <li>Accessible form validation and helpful error recovery</li>
                  <li>Motion that aids orientation (not decoration)</li>
                </ul>
              </div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <Image src="https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=1600&auto=format&fit=crop" alt="Accessible design" width={1600} height={1066} className="object-cover"/>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4) PERFORMANCE & SEO */}
      <section id="performance" className="py-24">
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true }}>
            <SectionHeading
              kicker="Speed = revenue"
              title="Performance engineering and SEO that compound"
              desc="We engineer for Core Web Vitals and purposeful crawling so you rank faster and convert more of the traffic you already have."
            />
            <motion.div variants={fadeUp} className="mt-10 grid md:grid-cols-3 gap-6">
              {[
                { t:'Core Web Vitals', d:'Sub-1s LCP on key templates; CLS-safe motion and media; deferring scripts and reducing hydration.' },
                { t:'Edge & caching', d:'Smart static/ISR for stable pages, server actions for forms, and cache tagging for instant updates.' },
                { t:'SEO plumbing', d:'Metadata, sitemaps, robots, canonical strategy, and schema — plus author/FAQ blocks that win SERPs.' },
              ].map((i)=>(
                <motion.div key={i.t} variants={fadeUp} className="glass rounded-xl p-6">
                  <div className="text-brand-400 font-medium">{i.t}</div>
                  <p className="opacity-80 mt-2">{i.d}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 relative rounded-2xl overflow-hidden border border-white/10">
              <Image src="https://images.unsplash.com/photo-1555421689-43cad7100751?q=80&w=1600&auto=format&fit=crop" alt="Performance charts" width={1600} height={900} className="object-cover"/>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5) DESIGN SYSTEM */}
      <section id="designsystem" className="py-24">
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true }}>
            <SectionHeading
              kicker="Ship faster"
              title="Design systems that scale without entropy"
              desc="Tokens, components, and content patterns that let teams publish safely while keeping brand, accessibility, and speed intact."
            />
            <motion.div variants={fadeUp} className="mt-10 grid md:grid-cols-3 gap-6">
              <ImageCard
                src="https://images.unsplash.com/photo-1587614382346-4ec70e388b28?q=80&w=1400&auto=format&fit=crop"
                alt="Component library"
                title="Component libraries"
                subtitle="Documented, versioned, and linted — built for real-world editors."
              />
              <ImageCard
                src="https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?q=80&w=1400&auto=format&fit=crop"
                alt="Brand tokens"
                title="Design tokens"
                subtitle="One source of truth for color, type, spacing, and motion."
              />
              <ImageCard
                src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1400&auto=format&fit=crop"
                alt="Docs"
                title="Practical docs"
                subtitle="Usage guidelines with copy/paste patterns and accessibility notes."
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 6) MOTION & 3D */}
      <section id="motion3d" className="py-24">
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true }}>
            <SectionHeading
              kicker="Delight, not dizziness"
              title="Motion and lightweight 3D that tell the story"
              desc="We use Framer Motion for micro-interactions and @react-three/fiber for subtle hero scenes that guide attention without hurting performance."
            />
            <motion.div variants={fadeUp} className="mt-10 grid lg:grid-cols-2 gap-8">
              <div className="glass rounded-2xl p-6">
                <h3 className="font-medium">Principles</h3>
                <ul className="list-disc pl-5 opacity-80 space-y-2 mt-3">
                  <li>Enter transitions ≤ 600ms with gentle easing</li>
                  <li>Reduce motion preference respected</li>
                  <li>3D kept to points/low-poly elements; images progressively enhanced</li>
                </ul>
                <p className="opacity-80 mt-4">
                  Motion clarifies hierarchy, showcases product depth, and increases perceived quality — when it’s fast and purposeful.
                </p>
              </div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <Image src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1600&auto=format&fit=crop" alt="3D abstract" width={1600} height={1066} className="object-cover"/>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 7) CASE STUDIES / WORK */}
      <section id="work" className="py-24">
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true }}>
            <SectionHeading
              kicker="Selected results"
              title="Case studies"
              desc="A snapshot of engagements where clarity, speed, and CRO added up to measurable revenue."
            />
            <motion.div variants={fadeUp} className="mt-10 grid md:grid-cols-3 gap-6">
              <ImageCard
                src="https://images.unsplash.com/photo-1533750516457-a7f992034fec?q=80&w=1400&auto=format&fit=crop"
                alt="SaaS dashboard"
                title="B2B SaaS — conversions +62%"
                subtitle="Rebuilt marketing site with Next.js, new pricing flow, and schema; improved LCP from 3.1s → 0.9s."
              />
              <ImageCard
                src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1400&auto=format&fit=crop"
                alt="Docs site"
                title="Developer docs — time to first deploy −41%"
                subtitle="Componentized docs with MDX and search; contextual CTAs to trials and templates."
              />
              <ImageCard
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1400&auto=format&fit=crop"
                alt="Ecommerce"
                title="DTC rollout — +28% revenue"
                subtitle="Edge-cached PDPs, image pipeline, and CRO-tested bundles; mobile CLS issues eliminated."
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 8) CONTACT / CTA */}
      <section id="contact" className="section-padding">
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true }} className="glass-premium rounded-3xl p-12 md:p-20 relative overflow-hidden max-w-6xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/8 via-accent-500/5 to-purple-500/8"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-brand-400/10 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-accent-400/10 to-transparent rounded-full blur-3xl"></div>
            <div className="relative z-10">
            <SectionHeading
                title="Let's architect your next unfair advantage"
                desc="Tell us your goals, constraints, and key dates. We'll respond with a scoped plan, timelines, and options — no fluff."
              />
              <motion.form variants={fadeUp} className="mt-16 grid md:grid-cols-3 gap-8">
                <input required placeholder="Your name" className="rounded-2xl glass border border-white/20 px-8 py-5 text-white placeholder-white/60 outline-none focus:border-brand-400 focus:shadow-glow transition-all duration-300 backdrop-blur-sm text-lg"/>
                <input required type="email" placeholder="Email" className="rounded-2xl glass border border-white/20 px-8 py-5 text-white placeholder-white/60 outline-none focus:border-brand-400 focus:shadow-glow transition-all duration-300 backdrop-blur-sm text-lg"/>
                <input placeholder="Company / Website" className="rounded-2xl glass border border-white/20 px-8 py-5 text-white placeholder-white/60 outline-none focus:border-brand-400 focus:shadow-glow transition-all duration-300 backdrop-blur-sm text-lg"/>
                <textarea placeholder="Project brief (goals, audience, timeline, KPIs)" className="md:col-span-3 rounded-2xl glass border border-white/20 px-8 py-5 h-40 text-white placeholder-white/60 outline-none focus:border-brand-400 focus:shadow-glow transition-all duration-300 backdrop-blur-sm resize-none text-lg"/>
                <button className="md:col-span-3 group relative rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 px-12 py-6 text-xl font-semibold text-white shadow-2xl hover:shadow-glow transition-all duration-300 hover:scale-105 overflow-hidden">
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    Request proposal
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
            </motion.form>
              <div className="mt-12 flex flex-wrap items-center gap-8 text-base text-white/80">
                <div className="flex items-center gap-3 group">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="group-hover:text-white transition-colors">We usually reply same business day</span>
                </div>
                <div className="w-px h-6 bg-white/30"></div>
                <div className="flex items-center gap-3 group">
                  <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                  <span className="group-hover:text-white transition-colors">No spam, ever</span>
                </div>
                <div className="w-px h-6 bg-white/30"></div>
                <div className="flex items-center gap-3 group">
                  <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                  <span className="group-hover:text-white transition-colors">100% confidential</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-white/10 bg-gradient-to-t from-black/20 to-transparent">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-6xl mx-auto">
            <div className="flex flex-col gap-4">
              <div className="font-bold text-2xl">
                <span className="text-gradient">Trend</span> 
                <span className="text-white/90"> Dev</span>
              </div>
              <p className="text-white/60 max-w-md">
                Building the future of web experiences with performance, accessibility, and conversion optimization at the core.
              </p>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex gap-6 text-sm">
                <a href="#" className="text-white/60 hover:text-white transition-colors duration-300">Privacy</a>
                <a href="#" className="text-white/60 hover:text-white transition-colors duration-300">Terms</a>
                <a href="#contact" className="text-white/60 hover:text-white transition-colors duration-300">Contact</a>
              </div>
              <div className="text-sm text-white/40">
                © {new Date().getFullYear()} Trend Dev. All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
