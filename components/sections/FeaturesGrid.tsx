'use client'

import { useRef, useState, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import {
    MdFlashOn, MdGpsFixed, MdBarChart, MdSecurity, MdLanguage, MdMemory,
    MdGroup, MdStar, MdBolt, MdCheck, MdAutoAwesome, MdRocketLaunch
} from 'react-icons/md'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    zap: MdFlashOn, target: MdGpsFixed, 'bar-chart': MdBarChart, shield: MdSecurity,
    globe: MdLanguage, cpu: MdMemory, users: MdGroup, star: MdStar,
    bolt: MdBolt, check: MdCheck, ai: MdAutoAwesome, rocket: MdRocketLaunch,
}

interface Feature {
    icon?: string
    title: string
    description: string
}

interface FeaturesGridProps {
    title?: string
    subtitle?: string
    features: Feature[]
}

export function FeaturesGrid({ title = 'What We Deliver', subtitle, features }: FeaturesGridProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })
    const [tilt, setTilt] = useState<Record<number, { x: number; y: number }>>({})

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>, idx: number) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 15
        setTilt(prev => ({ ...prev, [idx]: { x, y } }))
    }, [])

    const handleMouseLeave = useCallback((idx: number) => {
        setTilt(prev => ({ ...prev, [idx]: { x: 0, y: 0 } }))
    }, [])

    return (
        <section ref={ref} className="section-padding">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-16"
                >
                    {title && (
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">{title}</h2>
                    )}
                    {subtitle && <p className="text-white/50 max-w-xl mx-auto">{subtitle}</p>}
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {features.map((feature, i) => {
                        const Icon = iconMap[feature.icon || 'zap']
                        const t = tilt[i] || { x: 0, y: 0 }
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 25 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: i * 0.08, duration: 0.6 }}
                                className="glass border border-white/5 rounded-2xl p-6 cursor-default relative overflow-hidden group hover:border-primary/30 transition-all duration-300"
                                style={{
                                    transform: `perspective(1000px) rotateX(${-t.y}deg) rotateY(${t.x}deg) translateZ(10px)`,
                                    transition: 'transform 0.15s ease-out, border-color 0.3s',
                                }}
                                onMouseMove={e => handleMouseMove(e, i)}
                                onMouseLeave={() => handleMouseLeave(i)}
                            >
                                {/* Shimmer on hover */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
                                </div>

                                <div className="relative z-10">
                                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                                        <Icon className="text-xl text-primary" />
                                    </div>
                                    <h3 className="font-display font-semibold text-white mb-2 group-hover:text-primary transition-colors duration-200">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm text-white/50 leading-relaxed">{feature.description}</p>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
