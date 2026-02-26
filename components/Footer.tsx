'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MdArrowOutward } from 'react-icons/md'
import { FaTwitter, FaLinkedinIn, FaInstagram, FaFacebookF, FaYoutube } from 'react-icons/fa'
import siteConfig from '@/config/site.config.json'
import menuConfig from '@/config/menu.json'

interface FooterColumn {
    title: string
    links: { label: string; href: string }[]
}

export function Footer() {
    const year = new Date().getFullYear()
    const socials = [
        { icon: FaTwitter, href: siteConfig.social.twitter, label: 'Twitter' },
        { icon: FaLinkedinIn, href: siteConfig.social.linkedin, label: 'LinkedIn' },
        { icon: FaInstagram, href: siteConfig.social.instagram, label: 'Instagram' },
        { icon: FaFacebookF, href: siteConfig.social.facebook, label: 'Facebook' },
        { icon: FaYoutube, href: siteConfig.social.youtube, label: 'YouTube' },
    ]

    return (
        <footer className="relative bg-brand-dark border-t border-white/5 overflow-hidden">
            {/* Grid pattern */}
            <div className="absolute inset-0 grid-pattern opacity-30" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-glow-gradient opacity-20 blur-3xl pointer-events-none" />

            <div className="container-custom relative z-10">
                {/* Top strip */}
                <div className="py-12 border-b border-white/5">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                        {/* Brand */}
                        <div className="max-w-sm">
                            <Link href="/" className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center font-display font-bold text-black text-lg">
                                    TG
                                </div>
                                <span className="font-display font-bold text-xl text-white">{siteConfig.company}</span>
                            </Link>
                            <p className="text-sm text-white/40 leading-relaxed">{siteConfig.seo.defaultDescription}</p>
                            {/* Social links */}
                            <div className="flex items-center gap-3 mt-5">
                                {socials.map(({ icon: Icon, href, label }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="w-9 h-9 glass rounded-lg flex items-center justify-center text-white/40 hover:text-primary hover:border-primary/30 transition-all duration-200"
                                    >
                                        <Icon className="text-sm" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div className="w-full md:w-auto">
                            <p className="text-sm font-semibold text-white/60 mb-3">Get growth insights weekly</p>
                            <form className="flex gap-2" onSubmit={e => e.preventDefault()}>
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="flex-1 min-w-[220px] px-4 py-2.5 glass rounded-xl text-white placeholder-white/30 border border-white/10 focus:border-primary focus:outline-none text-sm"
                                />
                                <button
                                    type="submit"
                                    className="px-5 py-2.5 bg-primary text-black font-semibold text-sm rounded-xl hover:bg-primary-light transition-colors flex items-center gap-2"
                                >
                                    Subscribe <MdArrowOutward className="text-sm" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Links Grid */}
                <div className="py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
                    {(menuConfig.footer.columns as FooterColumn[]).map((col) => (
                        <div key={col.title}>
                            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">{col.title}</p>
                            <ul className="space-y-2.5">
                                {col.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/50 hover:text-primary transition-colors duration-200"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
                    <p>© {year} {siteConfig.company}. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        <Link href="/legal/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link href="/legal/terms-of-service" className="hover:text-primary transition-colors">Terms</Link>
                        <Link href="/legal/cookie-policy" className="hover:text-primary transition-colors">Cookies</Link>
                    </div>
                    <p>Built with ❤️ + AI</p>
                </div>
            </div>
        </footer>
    )
}
