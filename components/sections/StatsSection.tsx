'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MdTrendingUp, MdPeople, MdAttachMoney, MdTimer, MdStarRate, MdRocketLaunch } from 'react-icons/md'

const iconComponents: Record<string, React.ComponentType<{ className?: string }>> = {
    'trending-up': MdTrendingUp,
    'users': MdPeople,
    'dollar-sign': MdAttachMoney,
    'clock': MdTimer,
    'star': MdStarRate,
    'rocket': MdRocketLaunch,
}

interface Stat {
    value: string
    label: string
    icon?: string
}

interface StatsSectionProps {
    title?: string
    subtitle?: string
    stats: Stat[]
}

function Counter({ value }: { value: string }) {
    return (
        <span className="text-4xl md:text-5xl font-display font-bold text-gradient">
            {value}
        </span>
    )
}

export function StatsSection({ title, subtitle, stats }: StatsSectionProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section ref={ref} className="section-padding bg-brand-surface relative overflow-hidden">
            <div className="absolute inset-0 dot-pattern opacity-30" />
            <div className="container-custom relative z-10">
                {(title || subtitle) && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        {title && (
                            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">{title}</h2>
                        )}
                        {subtitle && <p className="text-white/50 max-w-xl mx-auto">{subtitle}</p>}
                    </motion.div>
                )}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, i) => {
                        const Icon = iconComponents[stat.icon || 'trending-up']
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="glass rounded-2xl p-6 md:p-8 text-center border border-white/5 hover:border-primary/30 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                    <Icon className="text-xl text-primary" />
                                </div>
                                <Counter value={stat.value} />
                                <p className="text-sm text-white/50 mt-2">{stat.label}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
