'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MdEdit, MdDelete, MdAdd, MdRefresh, MdOpenInNew } from 'react-icons/md'

interface Page {
    id: string
    title: string
    slug: string
    category: string
    layout_type: string
    created_at: string
    meta_title: string
}

export function PageTable() {
    const [pages, setPages] = useState<Page[]>([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')

    useEffect(() => { fetchPages() }, [])

    async function fetchPages() {
        setLoading(true)
        try {
            const res = await fetch('/api/admin/pages')
            if (res.ok) {
                const data = await res.json()
                setPages(data)
            }
        } catch (e) { console.error(e) }
        finally { setLoading(false) }
    }

    async function deletePage(id: string, title: string) {
        if (!confirm(`Delete "${title}"? This cannot be undone.`)) return
        await fetch(`/api/admin/pages/${id}`, { method: 'DELETE' })
        fetchPages()
    }

    const filtered = pages.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.slug.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <input
                    type="text"
                    placeholder="Search pages..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="flex-1 px-4 py-2.5 glass border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-primary focus:outline-none text-sm"
                />
                <button onClick={fetchPages} className="p-2.5 glass border border-white/10 rounded-xl text-white/50 hover:text-primary transition-colors">
                    <MdRefresh className="text-xl" />
                </button>
            </div>

            <div className="glass border border-white/5 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-white/5">
                                <th className="px-4 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider">Title</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider hidden md:table-cell">Category</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider hidden lg:table-cell">Layout</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider hidden lg:table-cell">Created</th>
                                <th className="px-4 py-3 text-right text-xs font-semibold text-white/40 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <tr key={i} className="border-b border-white/5">
                                        {Array.from({ length: 5 }).map((_, j) => (
                                            <td key={j} className="px-4 py-3">
                                                <div className="h-4 bg-white/5 rounded animate-pulse" />
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-4 py-12 text-center text-white/40">
                                        {search ? 'No pages match your search.' : 'No pages yet. Use the bulk generator to create them.'}
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((page) => (
                                    <motion.tr
                                        key={page.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="border-b border-white/5 hover:bg-white/2 transition-colors"
                                    >
                                        <td className="px-4 py-3">
                                            <div>
                                                <p className="text-white/80 font-medium truncate max-w-[200px]">{page.title}</p>
                                                <p className="text-xs text-white/40 mt-0.5">/{page.slug}</p>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 hidden md:table-cell">
                                            <span className="px-2 py-0.5 text-xs bg-white/5 text-white/60 rounded-full">{page.category}</span>
                                        </td>
                                        <td className="px-4 py-3 hidden lg:table-cell">
                                            <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full">{page.layout_type}</span>
                                        </td>
                                        <td className="px-4 py-3 hidden lg:table-cell text-xs text-white/40">
                                            {new Date(page.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link href={`/services/${page.slug}`} target="_blank"
                                                    className="p-1.5 text-white/30 hover:text-primary transition-colors" title="View page">
                                                    <MdOpenInNew className="text-base" />
                                                </Link>
                                                <button className="p-1.5 text-white/30 hover:text-primary transition-colors" title="Edit">
                                                    <MdEdit className="text-base" />
                                                </button>
                                                <button onClick={() => deletePage(page.id, page.title)}
                                                    className="p-1.5 text-white/30 hover:text-red-400 transition-colors" title="Delete">
                                                    <MdDelete className="text-base" />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                {!loading && filtered.length > 0 && (
                    <div className="px-4 py-3 border-t border-white/5 text-xs text-white/40">
                        Showing {filtered.length} of {pages.length} pages
                    </div>
                )}
            </div>
        </div>
    )
}
