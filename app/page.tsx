import { HeroSection } from '@/components/sections/HeroSection'
import { TestimonialsSlider } from '@/components/sections/TestimonialsSlider'
import { CTA } from '@/components/CTA'
import { FeaturesGrid } from '@/components/sections/FeaturesGrid'
import menuConfig from '@/config/menu.json'
import Link from 'next/link'
import { MdArrowOutward, MdAutoAwesome } from 'react-icons/md'
import { generateMetadata as genMeta, generateOrganizationSchema } from '@/lib/seo'
import type { Metadata } from 'next'
import Script from 'next/script'

export const metadata: Metadata = genMeta({})

const caseStudies = [
  { company: 'E-Commerce Giant', result: '+420% traffic', category: 'SEO', color: '#FF6A00' },
  { company: 'SaaS Startup', result: '$2.4M revenue', category: 'Performance Marketing', color: '#7B61FF' },
  { company: 'FinTech App', result: '6-week MVP', category: 'AI Development', color: '#00D4AA' },
  { company: 'D2C Brand', result: '3x ROAS', category: 'Influencer Marketing', color: '#FF9F00' },
]

export default function HomePage() {
  return (
    <>
      <Script id="home-schema" type="application/ld+json">
        {JSON.stringify(generateOrganizationSchema())}
      </Script>

      {/* Hero */}
      <HeroSection />

      {/* Services Preview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-primary/20 mb-6">
              <MdAutoAwesome className="text-primary" />
              <span className="text-sm font-medium text-primary">40+ Services</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 text-white">
              Everything You Need to <br />
              <span className="text-gradient">Dominate Online</span>
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto text-lg">
              From PPC campaigns to custom AI platforms — we are the last agency you will ever need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {menuConfig.megaMenu.columns.map((col, i) => (
              <div key={col.title} className="glass border border-white/5 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `${col.color}20` }}>
                  <span className="text-2xl" style={{ color: col.color }}>
                    {i === 0 ? '📣' : i === 1 ? '🌐' : i === 2 ? '🤖' : '📈'}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-white mb-2 group-hover:text-primary transition-colors">{col.title}</h3>
                <p className="text-xs text-white/40 mb-4">{col.items.length} services</p>
                <ul className="space-y-1.5">
                  {col.items.slice(0, 4).map((item) => (
                    <li key={item.slug}>
                      <Link href={`/services/${item.slug}`} className="text-xs text-white/50 hover:text-primary transition-colors flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-primary/50 flex-shrink-0" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/services" className="mt-4 flex items-center gap-1 text-xs text-primary font-semibold hover:gap-2 transition-all duration-200">
                  View all <MdArrowOutward className="text-sm" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Strip */}
      <section className="section-padding bg-brand-surface relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative z-10">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">Case Studies</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
              Real Results. Real Impact.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {caseStudies.map((cs, i) => (
              <div key={i} className="glass border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all duration-300 text-center group">
                <div className="w-12 h-12 mx-auto rounded-xl mb-4 flex items-center justify-center font-display font-bold text-white" style={{ background: `${cs.color}30`, border: `1px solid ${cs.color}30` }}>
                  {cs.company[0]}
                </div>
                <p className="text-2xl font-display font-bold mb-1" style={{ color: cs.color }}>{cs.result}</p>
                <p className="text-sm text-white/70 font-medium">{cs.company}</p>
                <p className="text-xs text-white/40 mt-1">{cs.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <FeaturesGrid
        title="Why TheGetNow?"
        subtitle="We combine bleeding-edge AI with human creativity to build growth systems that scale."
        features={[
          { icon: 'zap', title: 'AI-Powered Everything', description: 'Every strategy amplified by artificial intelligence for maximum efficiency.' },
          { icon: 'target', title: 'ROI-Obsessed', description: 'Every decision is made with your return on investment as the north star.' },
          { icon: 'rocket', title: 'Launch in 48 Hours', description: 'No long onboarding. We move fast and deliver real results from week one.' },
          { icon: 'shield', title: '30-Day Guarantee', description: 'Every engagement is backed by our results guarantee. Zero risk.' },
          { icon: 'globe', title: 'Global Reach', description: 'Multi-market campaigns and strategies for businesses of all sizes.' },
          { icon: 'bar-chart', title: 'Live Analytics', description: 'Real-time dashboard so you always know what is happening with your growth.' },
        ]}
      />

      {/* Testimonials */}
      <TestimonialsSlider />

      {/* CTA */}
      <CTA
        headline="Ready to Execute Growth?"
        subheadline="Join 500+ businesses growing with TheGetNow. First strategy call is completely free."
        primaryCta="Book Your Free Strategy Call"
        primaryHref="/contact"
        secondaryCta="Explore All Services"
        secondaryHref="/services"
        variant="orange"
      />
    </>
  )
}
