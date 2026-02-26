'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { MdEmail, MdLock, MdArrowForward } from 'react-icons/md'

export default function AdminLoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        const { error } = await supabase.auth.signInWithPassword({ email, password })

        if (error) {
            setError(error.message)
            setLoading(false)
        } else {
            router.push('/admin')
        }
    }

    return (
        <div className="min-h-screen bg-brand-black flex items-center justify-center p-4">
            <div className="absolute inset-0 grid-pattern opacity-30" />
            <div className="absolute inset-0 bg-glow-gradient opacity-20" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 w-full max-w-md"
            >
                <div className="text-center mb-8">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-primary flex items-center justify-center font-display font-bold text-black text-2xl mb-4">
                        TG
                    </div>
                    <h1 className="text-2xl font-display font-bold text-white">Admin Access</h1>
                    <p className="text-white/40 text-sm mt-1">TheGetNow Control Panel</p>
                </div>

                <div className="glass border border-white/10 rounded-3xl p-8">
                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <label className="block text-sm text-white/60 mb-2">Email</label>
                            <div className="relative">
                                <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-lg" />
                                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                                    placeholder="admin@thegetnow.com"
                                    className="w-full pl-10 pr-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-primary focus:outline-none text-sm"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm text-white/60 mb-2">Password</label>
                            <div className="relative">
                                <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-lg" />
                                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-primary focus:outline-none text-sm"
                                />
                            </div>
                        </div>

                        {error && (
                            <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 px-4 py-3 rounded-xl">{error}</p>
                        )}

                        <button type="submit" disabled={loading}
                            className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-black font-bold rounded-xl hover:bg-primary-light transition-all disabled:opacity-50">
                            {loading ? <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <>Sign In <MdArrowForward /></>}
                        </button>
                    </form>
                </div>
            </motion.div>
        </div>
    )
}
