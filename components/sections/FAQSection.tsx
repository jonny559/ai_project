'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { MdExpandMore } from 'react-icons/md'

interface FAQItem {
    q: string
    a: string
}

interface FAQSectionProps {
    title?: string
    items: FAQItem[]
}

export function FAQSection({ title = 'Frequently Asked Questions', items }: FAQSectionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(0)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section ref={ref} className="section-padding">
            <div className="container-custom max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white">{title}</h2>
                </motion.div>

                <div className="space-y-3">
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 15 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: i * 0.07, duration: 0.5 }}
                            className={`glass border rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === i ? 'border-primary/40' : 'border-white/5 hover:border-white/10'
                                }`}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                            >
                                <span className="font-semibold text-white pr-4">{item.q}</span>
                                <motion.div
                                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === i ? 'bg-primary text-black' : 'bg-white/5 text-white/50'
                                        }`}
                                >
                                    <MdExpandMore className="text-xl" />
                                </motion.div>
                            </button>

                            <motion.div
                                initial={false}
                                animate={{ height: openIndex === i ? 'auto' : 0 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                                className="overflow-hidden"
                            >
                                <p className="px-5 md:px-6 pb-5 md:pb-6 text-white/60 leading-relaxed">
                                    {item.a}
                                </p>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
