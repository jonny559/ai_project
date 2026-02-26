'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MdArrowOutward } from 'react-icons/md'

interface CTAProps {
    headline?: string
    subheadline?: string
    primaryCta?: string
    primaryHref?: string
    secondaryCta?: string
    secondaryHref?: string
    variant?: 'orange' | 'dark'
}

export function CTA({
    headline = 'Ready to Execute Growth?',
    subheadline = 'Join 500+ businesses growing with TheGetNow. First strategy call is free.',
    primaryCta = 'Book Your Free Call',
    primaryHref = '/contact',
    secondaryCta = 'Explore Services',
    secondaryHref = '/services',
    variant = 'orange',
}: CTAProps) {
    return (
        <section className="relative overflow-hidden py-24 md:py-32">
            {/* Background */}
            {variant === 'orange' ? (
                <>
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FF6A00] via-[#FF9F00] to-[#FF6A00] animate-gradient" />
                    <div className="absolute inset-0 dot-pattern opacity-20" />
                </>
            ) : (
                <>
                    <div className="absolute inset-0 bg-brand-surface" />
                    <div className="absolute inset-0 grid-pattern" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-glow-gradient opacity-40 blur-3xl" />
                </>
            )}

            <div className="container-custom relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <h2 className={`text-4xl md:text-6xl font-display font-bold mb-6 ${variant === 'orange' ? 'text-black' : 'text-white'
                        }`}>
                        {headline}
                    </h2>
                    <p className={`text-lg md:text-xl mb-10 max-w-2xl mx-auto ${variant === 'orange' ? 'text-black/70' : 'text-white/60'
                        }`}>
                        {subheadline}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href={primaryHref}
                            className={`inline-flex items-center gap-2 px-8 py-4 font-bold rounded-full text-lg transition-all duration-300 group ${variant === 'orange'
                                    ? 'bg-black text-white hover:bg-brand-dark hover:shadow-[0_0_30px_rgba(0,0,0,0.5)]'
                                    : 'bg-primary text-black hover:bg-primary-light hover:shadow-glow'
                                }`}
                        >
                            {primaryCta}
                            <MdArrowOutward className="text-xl group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </Link>
                        {secondaryCta && (
                            <Link
                                href={secondaryHref || '/'}
                                className={`inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-full text-lg border-2 transition-all duration-300 ${variant === 'orange'
                                        ? 'border-black/30 text-black hover:border-black'
                                        : 'border-white/20 text-white hover:border-primary hover:text-primary'
                                    }`}
                            >
                                {secondaryCta}
                            </Link>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
