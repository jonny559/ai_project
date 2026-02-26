'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { MdCheckCircle } from 'react-icons/md'

interface TwoColumnSectionProps {
    eyebrow?: string
    headline: string
    body: string
    bullets?: string[]
    imageUrl?: string
    imageAlt?: string
    reverse?: boolean
}

export function TwoColumnSection({
    eyebrow,
    headline,
    body,
    bullets = [],
    imageUrl = '/images/service-placeholder.jpg',
    imageAlt = 'Service illustration',
    reverse = false,
}: TwoColumnSectionProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section ref={ref} className="section-padding">
            <div className="container-custom">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: reverse ? 40 : -40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        className={reverse ? 'lg:order-2' : ''}
                    >
                        {eyebrow && (
                            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">{eyebrow}</p>
                        )}
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                            {headline}
                        </h2>
                        <div className="text-white/60 space-y-4 mb-8">
                            {body.split('\n\n').map((paragraph, i) => (
                                <p key={i} className="leading-relaxed">{paragraph}</p>
                            ))}
                        </div>
                        {bullets.length > 0 && (
                            <ul className="space-y-3">
                                {bullets.map((bullet, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ delay: 0.1 * i + 0.3, duration: 0.5 }}
                                        className="flex items-start gap-3"
                                    >
                                        <MdCheckCircle className="text-lg text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-white/70">{bullet}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        )}
                    </motion.div>

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: reverse ? -40 : 40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className={`relative ${reverse ? 'lg:order-1' : ''}`}
                    >
                        <div className="relative rounded-3xl overflow-hidden aspect-[4/3] glass-light border border-white/5 group">
                            {/* Gradient placeholder if no real image */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-brand-surface to-secondary/5" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/20 flex items-center justify-center mb-4 animate-float">
                                        <span className="text-4xl">🚀</span>
                                    </div>
                                    <p className="text-white/30 text-sm">{imageAlt}</p>
                                </div>
                            </div>
                        </div>
                        {/* Floating badge */}
                        <div className="absolute -bottom-4 -left-4 glass border border-white/10 rounded-2xl px-5 py-3 shadow-card">
                            <p className="text-xs text-white/40">Delivered result</p>
                            <p className="text-lg font-display font-bold text-primary">+340% ROI</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
