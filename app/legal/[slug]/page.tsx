import { notFound } from 'next/navigation'
import { generateMetadata as genMeta } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'

interface PageProps {
    params: Promise<{ slug: string }>
}

const legalPages: Record<string, { title: string; content: string }> = {
    'privacy-policy': {
        title: 'Privacy Policy',
        content: `Last updated: February 2026\n\n**1. Introduction**\nTheGetNow ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.\n\n**2. Information We Collect**\nWe collect information you provide directly, such as name, email, and phone number through our contact form. We also collect usage data automatically.\n\n**3. Use of Information**\nWe use your information to provide and improve our services, respond to inquiries, and send marketing communications (with your consent).\n\n**4. Data Security**\nWe implement industry-standard security measures to protect your personal information.\n\n**5. Contact Us**\nFor privacy-related questions, email us at privacy@thegetnow.com`,
    },
    'terms-of-service': {
        title: 'Terms of Service',
        content: `Last updated: February 2026\n\n**1. Acceptance of Terms**\nBy using TheGetNow services, you agree to these Terms of Service.\n\n**2. Services**\nWe provide digital marketing, AI development, SEO, and web development services as described on our website.\n\n**3. Payment**\nPayment terms are specified in individual service agreements. All fees are non-refundable except as stated in our 30-day guarantee policy.\n\n**4. Intellectual Property**\nAll deliverables created for you become your property upon full payment. Our proprietary tools and methodologies remain ours.\n\n**5. Limitation of Liability**\nOur liability is limited to the amount paid for the specific service in question.\n\n**6. Contact**\nlegal@thegetnow.com`,
    },
    'cookie-policy': {
        title: 'Cookie Policy',
        content: `Last updated: February 2026\n\n**What are cookies?**\nCookies are small text files stored on your device when you visit our website.\n\n**How we use cookies**\n- Essential cookies: Required for basic site functionality\n- Analytics cookies: Help us understand how visitors use our site\n- Marketing cookies: Used to deliver relevant advertisements\n\n**Managing cookies**\nYou can control cookies through your browser settings. Disabling certain cookies may affect site functionality.\n\n**Contact**\nFor cookie-related questions: privacy@thegetnow.com`,
    },
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params
    const page = legalPages[slug]
    if (!page) return genMeta({ title: 'Not Found' })
    return genMeta({ title: page.title, slug: `legal/${slug}` })
}

export function generateStaticParams() {
    return Object.keys(legalPages).map(slug => ({ slug }))
}

export default async function LegalPage({ params }: PageProps) {
    const { slug } = await params
    const page = legalPages[slug]
    if (!page) notFound()

    return (
        <div className="pt-24 pb-20 min-h-screen">
            <div className="container-custom max-w-3xl">
                <div className="flex items-center gap-2 text-sm text-white/40 mb-8">
                    <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    <span>/</span>
                    <span className="text-white/60">{page.title}</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-10">{page.title}</h1>
                <div className="glass border border-white/5 rounded-3xl p-8 md:p-10">
                    {page.content.split('\n\n').map((block, i) => {
                        if (block.startsWith('**') && block.endsWith('**')) {
                            return <h3 key={i} className="text-lg font-semibold text-white mt-8 mb-3">{block.replace(/\*\*/g, '')}</h3>
                        }
                        if (block.includes('**')) {
                            const parts = block.split(/\*\*(.*?)\*\*/g)
                            return (
                                <p key={i} className="text-white/60 leading-relaxed mb-4">
                                    {parts.map((part, j) => j % 2 ? <strong key={j} className="text-white">{part}</strong> : part)}
                                </p>
                            )
                        }
                        return <p key={i} className="text-white/60 leading-relaxed mb-4">{block}</p>
                    })}
                </div>
            </div>
        </div>
    )
}
