'use client'

import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MdArrowBack, MdArrowForward, MdStar } from 'react-icons/md'

const testimonials = [
    {
        name: 'Sarah Mitchell',
        role: 'CEO, TechVenture',
        text: 'TheGetNow transformed our entire digital presence. We went from invisible to dominating our niche in 4 months. The ROI has been nothing short of extraordinary.',
        rating: 5,
        result: '+420% Organic Traffic',
    },
    {
        name: 'James Rodriguez',
        role: 'Marketing Director, GrowthCo',
        text: "The AI-powered content engine they built for us generates 100+ optimized pages automatically. It's like having a 50-person content team working 24/7.",
        rating: 5,
        result: '$2.4M Revenue Added',
    },
    {
        name: 'Priya Sharma',
        role: 'Founder, E-Commerce Plus',
        text: 'From landing page to Shopify store to full SEO campaign — TheGetNow handled everything. Our sales tripled in 90 days. Absolutely recommend.',
        rating: 5,
        result: '3x Sales in 90 Days',
    },
    {
        name: 'David Chen',
        role: 'CTO, AIStartup',
        text: "They built our LLM-powered platform from scratch. The team's expertise in AI development is unmatched. Delivered on time, under budget, and exceeded every spec.",
        rating: 5,
        result: 'MVP in 6 Weeks',
    },
]

export function TestimonialsSlider() {
    const [current, setCurrent] = useState(0)
    const [isAutoPlaying, setIsAutoPlaying] = useState(true)

    useEffect(() => {
        if (!isAutoPlaying) return
        const timer = setInterval(() => {
            setCurrent(prev => (prev + 1) % testimonials.length)
        }, 4000)
        return () => clearInterval(timer)
    }, [isAutoPlaying])

    const prev = () => { setIsAutoPlaying(false); setCurrent(p => (p - 1 + testimonials.length) % testimonials.length) }
    const next = () => { setIsAutoPlaying(false); setCurrent(p => (p + 1) % testimonials.length) }

    return (
        <section className="section-padding bg-brand-surface relative overflow-hidden">
            <div className="absolute inset-0 dot-pattern opacity-20" />
            <div className="container-custom relative z-10">
                <div className="text-center mb-16">
                    <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">Testimonials</p>
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
                        Clients Who <span className="text-gradient">Growth</span>
                    </h2>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="glass border border-white/5 rounded-3xl p-8 md:p-12 text-center"
                    >
                        {/* Stars */}
                        <div className="flex items-center justify-center gap-1 mb-6">
                            {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                                <MdStar key={i} className="text-yellow-400 text-xl" />
                            ))}
                        </div>

                        <p className="text-xl md:text-2xl text-white/80 leading-relaxed mb-8 italic">
                            "{testimonials[current].text}"
                        </p>

                        <div className="flex items-center justify-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-display font-bold text-primary text-lg">
                                {testimonials[current].name[0]}
                            </div>
                            <div className="text-left">
                                <p className="font-semibold text-white">{testimonials[current].name}</p>
                                <p className="text-sm text-white/50">{testimonials[current].role}</p>
                            </div>
                            <div className="ml-4 px-4 py-1.5 glass border border-primary/20 rounded-full">
                                <p className="text-sm font-semibold text-primary">{testimonials[current].result}</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Controls */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <button onClick={prev} className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/50 hover:text-primary hover:border-primary/30 border border-white/10 transition-all duration-200">
                            <MdArrowBack />
                        </button>
                        <div className="flex gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => { setIsAutoPlaying(false); setCurrent(i) }}
                                    className={`transition-all duration-300 rounded-full ${i === current ? 'w-8 h-2 bg-primary' : 'w-2 h-2 bg-white/20'
                                        }`}
                                />
                            ))}
                        </div>
                        <button onClick={next} className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/50 hover:text-primary hover:border-primary/30 border border-white/10 transition-all duration-200">
                            <MdArrowForward />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
