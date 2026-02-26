'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { MdAutoAwesome, MdCheckCircle, MdError, MdRefresh, MdClose } from 'react-icons/md'
import { getAllServiceSlugs } from '@/lib/page-generator'

interface GenerateResult {
    success: number
    failed: number
    skipped: number
    errors: string[]
}

interface ProgressItem {
    slug: string
    status: 'pending' | 'generating' | 'done' | 'skipped' | 'error'
}

export function BulkGenerator() {
    const [isRunning, setIsRunning] = useState(false)
    const [progress, setProgress] = useState<ProgressItem[]>([])
    const [result, setResult] = useState<GenerateResult | null>(null)
    const [currentSlug, setCurrentSlug] = useState('')

    const services = getAllServiceSlugs()

    const startGeneration = useCallback(async () => {
        setIsRunning(true)
        setResult(null)
        setProgress(services.map(s => ({ slug: s.slug, status: 'pending' })))

        try {
            const response = await fetch('/api/admin/bulk-generate', { method: 'POST' })
            const data = await response.json()

            if (!response.ok) throw new Error(data.error || 'Generation failed')

            // Poll for progress
            const intervalId = setInterval(async () => {
                const statusRes = await fetch('/api/admin/bulk-status')
                if (statusRes.ok) {
                    const statusData = await statusRes.json()
                    setProgress(statusData.progress || [])
                    setCurrentSlug(statusData.current || '')

                    if (statusData.done) {
                        clearInterval(intervalId)
                        setResult(statusData.result)
                        setIsRunning(false)
                    }
                }
            }, 1000)
        } catch (err) {
            console.error('Bulk generation error:', err)
            setIsRunning(false)
        }
    }, [services])

    const completedCount = progress.filter(p => p.status === 'done').length
    const percentage = services.length > 0 ? Math.round((completedCount / services.length) * 100) : 0

    return (
        <div className="space-y-6">
            <div className="glass border border-white/5 rounded-2xl p-6">
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-xl font-display font-bold text-white mb-1">Bulk Page Generator</h2>
                        <p className="text-sm text-white/50">
                            Generate {services.length} SEO-optimized pages using AI. Each page gets a unique layout and content.
                        </p>
                    </div>
                    <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-semibold whitespace-nowrap">
                        {services.length} pages
                    </span>
                </div>

                {/* Progress bar */}
                {(isRunning || completedCount > 0) && (
                    <div className="mb-6">
                        <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-white/60">
                                {isRunning ? `Generating: ${currentSlug || '...'}` : 'Complete!'}
                            </span>
                            <span className="text-primary font-semibold">{percentage}%</span>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-primary rounded-full"
                                animate={{ width: `${percentage}%` }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                        <p className="text-xs text-white/40 mt-2">
                            {completedCount} of {services.length} pages generated
                        </p>
                    </div>
                )}

                <button
                    onClick={startGeneration}
                    disabled={isRunning}
                    className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-black font-bold rounded-xl hover:bg-primary-light transition-all disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                >
                    {isRunning ? (
                        <>
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full" />
                            Generating Pages...
                        </>
                    ) : (
                        <>
                            <MdAutoAwesome className="text-xl" />
                            Generate {services.length} SEO Pages
                        </>
                    )}
                </button>
            </div>

            {/* Result */}
            {result && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="glass border border-white/5 rounded-2xl p-6">
                    <h3 className="font-bold text-white mb-4">Generation Complete!</h3>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                        {[
                            { label: 'Generated', value: result.success, color: 'text-green-400', icon: MdCheckCircle },
                            { label: 'Skipped (exists)', value: result.skipped, color: 'text-yellow-400', icon: MdRefresh },
                            { label: 'Failed', value: result.failed, color: 'text-red-400', icon: MdError },
                        ].map(({ label, value, color, icon: Icon }) => (
                            <div key={label} className="text-center glass rounded-xl p-4 border border-white/5">
                                <Icon className={`text-2xl ${color} mx-auto mb-1`} />
                                <p className={`text-2xl font-bold ${color}`}>{value}</p>
                                <p className="text-xs text-white/40">{label}</p>
                            </div>
                        ))}
                    </div>
                    {result.errors.length > 0 && (
                        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                            <p className="text-sm font-semibold text-red-400 mb-2">Errors:</p>
                            <ul className="space-y-1">
                                {result.errors.slice(0, 5).map((err, i) => (
                                    <li key={i} className="text-xs text-red-300/70">{err}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </motion.div>
            )}

            {/* Service list preview */}
            <div className="glass border border-white/5 rounded-2xl p-6">
                <p className="text-sm font-semibold text-white/60 mb-4">Services to generate ({services.length} total)</p>
                <div className="max-h-48 overflow-y-auto space-y-1 pr-1">
                    {services.map((s) => {
                        const progressItem = progress.find(p => p.slug === s.slug)
                        return (
                            <div key={s.slug} className="flex items-center justify-between py-1.5 px-3 rounded-lg hover:bg-white/5 transition-colors">
                                <div>
                                    <p className="text-sm text-white/70">{s.title}</p>
                                    <p className="text-xs text-white/30">{s.category}</p>
                                </div>
                                {progressItem && (
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${progressItem.status === 'done' ? 'bg-green-500/20 text-green-400' :
                                            progressItem.status === 'error' ? 'bg-red-500/20 text-red-400' :
                                                progressItem.status === 'skipped' ? 'bg-yellow-500/20 text-yellow-400' :
                                                    progressItem.status === 'generating' ? 'bg-blue-500/20 text-blue-400' :
                                                        'bg-white/5 text-white/30'
                                        }`}>
                                        {progressItem.status}
                                    </span>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
