'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ThemeToggle } from './ThemeToggle'
import { MegaMenu } from './MegaMenu'
import { MdMenu, MdClose, MdArrowOutward } from 'react-icons/md'
import siteConfig from '@/config/site.config.json'
import menuConfig from '@/config/menu.json'

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileOpen, setIsMobileOpen] = useState(false)
    const [megaMenuOpen, setMegaMenuOpen] = useState(false)
    const megaMenuTimeout = useRef<NodeJS.Timeout | null>(null)

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleMouseEnter = () => {
        if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current)
        setMegaMenuOpen(true)
    }

    const handleMouseLeave = () => {
        megaMenuTimeout.current = setTimeout(() => setMegaMenuOpen(false), 200)
    }

    return (
        <>
            <motion.header
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                        ? 'glass border-b border-white/5 py-3'
                        : 'bg-transparent py-5'
                    }`}
            >
                <div className="container-custom">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="relative w-10 h-10">
                                <div className="absolute inset-0 rounded-xl bg-primary animate-pulse-glow opacity-60" />
                                <div className="relative w-10 h-10 rounded-xl bg-primary flex items-center justify-center font-display font-bold text-black text-lg">
                                    TG
                                </div>
                            </div>
                            <span className="font-display font-bold text-xl text-white group-hover:text-primary transition-colors duration-300">
                                {siteConfig.company}
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex items-center gap-1">
                            {menuConfig.nav.map((item) =>
                                item.hasMegaMenu ? (
                                    <div
                                        key={item.label}
                                        className="relative"
                                        onMouseEnter={handleMouseEnter}
                                        onMouseLeave={handleMouseLeave}
                                    >
                                        <button className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white/80 hover:text-primary transition-colors duration-200 rounded-lg hover:bg-white/5">
                                            {item.label}
                                            <motion.span
                                                animate={{ rotate: megaMenuOpen ? 180 : 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="text-xs opacity-60"
                                            >
                                                ▾
                                            </motion.span>
                                        </button>
                                    </div>
                                ) : (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className="px-4 py-2 text-sm font-medium text-white/80 hover:text-primary transition-colors duration-200 rounded-lg hover:bg-white/5"
                                    >
                                        {item.label}
                                    </Link>
                                )
                            )}
                        </nav>

                        {/* Right Side */}
                        <div className="flex items-center gap-3">
                            <ThemeToggle />
                            <Link
                                href="/contact"
                                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-black font-semibold text-sm rounded-full hover:bg-primary-light transition-all duration-300 hover:shadow-glow group"
                            >
                                Get Started
                                <MdArrowOutward className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                            </Link>
                            <button
                                onClick={() => setIsMobileOpen(!isMobileOpen)}
                                className="lg:hidden p-2 text-white/80 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                                aria-label="Toggle menu"
                            >
                                {isMobileOpen ? <MdClose className="text-2xl" /> : <MdMenu className="text-2xl" />}
                            </button>
                        </div>
                    </div>
                </div>
            </motion.header>

            {/* Mega Menu */}
            <AnimatePresence>
                {megaMenuOpen && (
                    <MegaMenu
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                    />
                )}
            </AnimatePresence>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="fixed inset-y-0 right-0 z-40 w-full max-w-sm glass border-l border-white/10 overflow-y-auto"
                    >
                        <div className="p-6 pt-24">
                            <nav className="flex flex-col gap-2">
                                {menuConfig.nav.map((item) => (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        onClick={() => setIsMobileOpen(false)}
                                        className="flex items-center justify-between px-4 py-3 text-white/80 hover:text-primary hover:bg-white/5 rounded-xl transition-all duration-200 font-medium"
                                    >
                                        {item.label}
                                        <MdArrowOutward className="text-sm opacity-50" />
                                    </Link>
                                ))}
                            </nav>

                            <div className="mt-8 pt-8 border-t border-white/10">
                                <p className="text-xs text-white/40 uppercase tracking-widest mb-4">Services</p>
                                <div className="grid grid-cols-1 gap-2">
                                    {menuConfig.megaMenu.columns[0].items.slice(0, 5).map((item) => (
                                        <Link
                                            key={item.slug}
                                            href={`/services/${item.slug}`}
                                            onClick={() => setIsMobileOpen(false)}
                                            className="px-4 py-2.5 text-sm text-white/60 hover:text-primary hover:bg-white/5 rounded-lg transition-all duration-200"
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <Link
                                href="/contact"
                                onClick={() => setIsMobileOpen(false)}
                                className="mt-8 flex items-center justify-center gap-2 w-full py-4 bg-primary text-black font-semibold rounded-full hover:bg-primary-light transition-all duration-300"
                            >
                                Get Started <MdArrowOutward />
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Backdrop */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}
        </>
    )
}
