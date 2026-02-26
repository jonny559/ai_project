'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MdArrowOutward, MdPlayCircle } from 'react-icons/md'
import gsap from 'gsap'

interface HeroSectionProps {
    headline?: string
    subheadline?: string
    ctaText?: string
    ctaHref?: string
    badge?: string
    secondaryCta?: string
    secondaryHref?: string
}

export function HeroSection({
    headline = 'Execute Growth. Now.',
    subheadline = 'AI-powered digital growth engine. SEO, Ads, Web Dev, and AI development — all under one roof.',
    ctaText = 'Get Started Free',
    ctaHref = '/contact',
    badge = 'AI-Powered Growth Engine',
    secondaryCta = 'See How It Works',
    secondaryHref = '/blog',
}: HeroSectionProps) {
    const heroRef = useRef<HTMLDivElement>(null)
    const orb1Ref = useRef<HTMLDivElement>(null)
    const orb2Ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!heroRef.current) return

        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e
            const { innerWidth, innerHeight } = window
            const x = (clientX / innerWidth - 0.5) * 30
            const y = (clientY / innerHeight - 0.5) * 30

            gsap.to(orb1Ref.current, { x: x * 1.5, y: y * 1.5, duration: 2, ease: 'power2.out' })
            gsap.to(orb2Ref.current, { x: -x, y: -y, duration: 2.5, ease: 'power2.out' })
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background layers */}
            <div className="absolute inset-0 bg-brand-black" />
            <div className="absolute inset-0 grid-pattern" />

            {/* Animated orbs */}
            <div ref={orb1Ref} className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
            <div ref={orb2Ref} className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />

            {/* Noise overlay */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
                backgroundRepeat: 'repeat',
            }} />

            <div className="container-custom relative z-10 text-center pt-24">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-primary/20 mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm font-medium text-primary">{badge}</span>
                </motion.div>

                {/* Main headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.05] mb-6"
                >
                    <span className="text-white">Execute</span>{' '}
                    <span className="text-gradient">Growth.</span>
                    <br />
                    <span className="text-white">Now.</span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.35 }}
                    className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    {subheadline}
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link
                        href={ctaHref}
                        className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-black font-bold text-lg rounded-full hover:bg-primary-light transition-all duration-300 hover:shadow-glow hover:-translate-y-0.5"
                    >
                        {ctaText}
                        <MdArrowOutward className="text-xl group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                    <Link
                        href={secondaryHref}
                        className="group inline-flex items-center gap-2 px-8 py-4 text-white/70 font-semibold text-lg rounded-full border border-white/10 hover:border-white/30 hover:text-white transition-all duration-300"
                    >
                        <MdPlayCircle className="text-2xl text-primary" />
                        {secondaryCta}
                    </Link>
                </motion.div>

                {/* Stats row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.65 }}
                    className="flex flex-wrap items-center justify-center gap-8 mt-16 pt-10 border-t border-white/5"
                >
                    {[
                        { value: '500+', label: 'Clients Served' },
                        { value: '$12M+', label: 'Revenue Generated' },
                        { value: '340%', label: 'Avg. ROI' },
                        { value: '48h', label: 'Avg. Launch Time' },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <p className="text-2xl md:text-3xl font-display font-bold text-gradient">{stat.value}</p>
                            <p className="text-sm text-white/40 mt-1">{stat.label}</p>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-white/30 uppercase tracking-widest">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
                >
                    <div className="w-1 h-2 rounded-full bg-primary" />
                </motion.div>
            </motion.div>
        </section>
    )
}
