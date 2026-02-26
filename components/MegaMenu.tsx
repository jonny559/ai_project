'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import * as MdIcons from 'react-icons/md'
import menuConfig from '@/config/menu.json'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = MdIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>

function getIcon(name: string, className?: string) {
    const Icon = iconMap[name]
    if (!Icon) return <span className={`text-xl opacity-50 ${className}`}>◆</span>
    return <Icon className={className} />
}

interface MegaMenuProps {
    onMouseEnter: () => void
    onMouseLeave: () => void
}

export function MegaMenu({ onMouseEnter, onMouseLeave }: MegaMenuProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed top-[60px] left-0 right-0 z-40"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <div className="mega-menu-overlay shadow-2xl">
                <div className="container-custom py-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {menuConfig.megaMenu.columns.map((column, colIdx) => (
                            <motion.div
                                key={column.title}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: colIdx * 0.05, duration: 0.3 }}
                            >
                                {/* Column Header */}
                                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
                                    <div
                                        className="p-1.5 rounded-lg"
                                        style={{ background: `${column.color}22` }}
                                    >
                                        <span style={{ color: column.color }} className="text-lg">
                                            {getIcon(column.icon)}
                                        </span>
                                    </div>
                                    <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
                                        {column.title}
                                    </p>
                                    {column.featured && (
                                        <span className="ml-auto px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-primary/20 text-primary rounded">
                                            AI
                                        </span>
                                    )}
                                </div>

                                {/* Items */}
                                <ul className="space-y-0.5">
                                    {column.items.map((item) => (
                                        <li key={item.slug}>
                                            <Link
                                                href={`/services/${item.slug}`}
                                                className="group flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all duration-200"
                                            >
                                                <div
                                                    className="mt-0.5 p-1.5 rounded-lg opacity-70 group-hover:opacity-100 transition-opacity flex-shrink-0"
                                                    style={{ background: `${column.color}15` }}
                                                >
                                                    <span style={{ color: column.color }} className="text-sm block">
                                                        {getIcon(item.icon)}
                                                    </span>
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-medium text-white/80 group-hover:text-white transition-colors duration-200 leading-tight">
                                                        {item.label}
                                                    </p>
                                                    <p className="text-xs text-white/40 mt-0.5 leading-tight truncate">
                                                        {item.description}
                                                    </p>
                                                </div>
                                                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                                                    <svg className="w-3 h-3 text-primary mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                                                    </svg>
                                                </div>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>

                    {/* Bottom CTA Strip */}
                    <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-6">
                            <p className="text-sm text-white/40">Need help choosing?</p>
                            <Link
                                href="/contact"
                                className="text-sm font-semibold text-primary hover:text-primary-light transition-colors duration-200 flex items-center gap-1"
                            >
                                Talk to an expert →
                            </Link>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-white/30">
                            <span>500+ Happy Clients</span>
                            <span>•</span>
                            <span>30-Day Guarantee</span>
                            <span>•</span>
                            <span>AI-Powered Growth</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
