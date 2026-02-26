'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdCheckCircle, MdError, MdSend } from 'react-icons/md'
import { supabase } from '@/lib/supabase'

interface FormData {
    name: string
    email: string
    phone: string
    message: string
}

export function ContactForm() {
    const [formData, setFormData] = useState<FormData>({ name: '', email: '', phone: '', message: '' })
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [errorMsg, setErrorMsg] = useState('')
    const [honeypot, setHoneypot] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Spam protection
        if (honeypot) return

        if (!formData.name || !formData.email || !formData.message) {
            setErrorMsg('Please fill in all required fields.')
            setStatus('error')
            return
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(formData.email)) {
            setErrorMsg('Please enter a valid email address.')
            setStatus('error')
            return
        }

        setStatus('loading')

        try {
            const { error } = await supabase.from('contacts').insert({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                message: formData.message,
            })

            if (error) throw error
            setStatus('success')
        } catch (err) {
            console.error('Contact form error:', err)
            setErrorMsg('Something went wrong. Please try again or email us directly.')
            setStatus('error')
        }
    }

    if (status === 'success') {
        return (
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="flex flex-col items-center justify-center py-16 text-center"
            >
                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                    <MdCheckCircle className="text-5xl text-green-400" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-3">Message Received!</h3>
                <p className="text-white/60 max-w-sm">
                    We'll get back to you within 24 hours. Check your email for a confirmation.
                </p>
                <button
                    onClick={() => { setStatus('idle'); setFormData({ name: '', email: '', phone: '', message: '' }) }}
                    className="mt-8 px-6 py-3 text-sm text-primary border border-primary/30 rounded-full hover:bg-primary/10 transition-colors"
                >
                    Send another message
                </button>
            </motion.div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {/* Honeypot field - hidden from real users */}
            <input
                type="text"
                name="_gotcha"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={e => setHoneypot(e.target.value)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white/60 mb-2">
                        Full Name <span className="text-primary">*</span>
                    </label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        required
                        className="w-full px-4 py-3 glass rounded-xl text-white placeholder-white/30 border border-white/10 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all duration-200 text-sm"
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white/60 mb-2">
                        Email Address <span className="text-primary">*</span>
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        required
                        className="w-full px-4 py-3 glass rounded-xl text-white placeholder-white/30 border border-white/10 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all duration-200 text-sm"
                    />
                </div>
            </div>

            <div>
                <label htmlFor="phone" className="block text-sm font-medium text-white/60 mb-2">
                    Phone Number <span className="text-white/30">(optional)</span>
                </label>
                <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 glass rounded-xl text-white placeholder-white/30 border border-white/10 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all duration-200 text-sm"
                />
            </div>

            <div>
                <label htmlFor="message" className="block text-sm font-medium text-white/60 mb-2">
                    Message <span className="text-primary">*</span>
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us about your project and goals..."
                    required
                    className="w-full px-4 py-3 glass rounded-xl text-white placeholder-white/30 border border-white/10 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all duration-200 text-sm resize-none"
                />
            </div>

            <AnimatePresence>
                {status === 'error' && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm"
                    >
                        <MdError className="text-lg flex-shrink-0" />
                        {errorMsg}
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-primary text-black font-bold rounded-xl hover:bg-primary-light transition-all duration-300 hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {status === 'loading' ? (
                    <>
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full"
                        />
                        Sending...
                    </>
                ) : (
                    <>
                        Send Message
                        <MdSend className="text-lg" />
                    </>
                )}
            </button>
        </form>
    )
}
