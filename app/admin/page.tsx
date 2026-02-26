'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MdDashboard, MdPages, MdAutoAwesome, MdPeople, MdLogout, MdAnalytics } from 'react-icons/md'
import { PageTable } from './components/PageTable'
import { BulkGenerator } from './components/BulkGenerator'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import siteConfig from '@/config/site.config.json'

type Tab = 'overview' | 'pages' | 'generator' | 'contacts'

interface Stats {
    pages: number
    contacts: number
    blogs: number
}

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState<Tab>('overview')
    const [user, setUser] = useState<{ email?: string } | null>(null)
    const [stats, setStats] = useState<Stats>({ pages: 0, contacts: 0, blogs: 0 })
    const router = useRouter()

    useEffect(() => {
        supabase.auth.getUser().then(({ data: { user } }) => {
            if (!user) { router.push('/admin/login'); return }
            setUser(user)
        })
        fetchStats()
    }, [router])

    async function fetchStats() {
        const [pagesRes, contactsRes, blogsRes] = await Promise.all([
            supabase.from('pages').select('id', { count: 'exact', head: true }),
            supabase.from('contacts').select('id', { count: 'exact', head: true }),
            supabase.from('blogs').select('id', { count: 'exact', head: true }),
        ])
        setStats({
            pages: pagesRes.count || 0,
            contacts: contactsRes.count || 0,
            blogs: blogsRes.count || 0,
        })
    }

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        router.push('/admin/login')
    }

    const tabs = [
        { id: 'overview' as Tab, label: 'Overview', icon: MdDashboard },
        { id: 'pages' as Tab, label: 'Pages', icon: MdPages },
        { id: 'generator' as Tab, label: 'AI Generator', icon: MdAutoAwesome },
        { id: 'contacts' as Tab, label: 'Contacts', icon: MdPeople },
    ]

    return (
        <div className="min-h-screen bg-brand-black">
            {/* Sidebar */}
            <div className="fixed left-0 top-0 bottom-0 w-64 bg-brand-surface border-r border-white/5 flex flex-col z-20">
                <div className="p-5 border-b border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-black text-sm">TG</div>
                        <div>
                            <p className="text-sm font-bold text-white">{siteConfig.company}</p>
                            <p className="text-xs text-white/40">Admin Panel</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {tabs.map(({ id, label, icon: Icon }) => (
                        <button
                            key={id}
                            onClick={() => setActiveTab(id)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${activeTab === id
                                    ? 'bg-primary text-black'
                                    : 'text-white/50 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <Icon className="text-lg" />
                            {label}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <p className="text-xs text-white/30 mb-2 truncate">{user?.email}</p>
                    <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                    >
                        <MdLogout className="text-lg" />
                        Sign Out
                    </button>
                </div>
            </div>

            {/* Main */}
            <div className="ml-64 p-8">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-2xl font-display font-bold text-white">
                                {tabs.find(t => t.id === activeTab)?.label}
                            </h1>
                            <p className="text-sm text-white/40 mt-1">TheGetNow Admin Dashboard</p>
                        </div>
                    </div>

                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {[
                                    { label: 'Total Pages', value: stats.pages, icon: MdPages, color: '#FF6A00' },
                                    { label: 'Contacts', value: stats.contacts, icon: MdPeople, color: '#00D4AA' },
                                    { label: 'Blog Posts', value: stats.blogs, icon: MdAnalytics, color: '#7B61FF' },
                                ].map(({ label, value, icon: Icon, color }) => (
                                    <div key={label} className="glass border border-white/5 rounded-2xl p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <p className="text-sm text-white/50">{label}</p>
                                            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}15` }}>
                                                <Icon style={{ color }} className="text-lg" />
                                            </div>
                                        </div>
                                        <p className="text-3xl font-display font-bold text-white">{value}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="glass border border-white/5 rounded-2xl p-6">
                                <h2 className="font-semibold text-white mb-4">Quick Actions</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <button onClick={() => setActiveTab('generator')}
                                        className="flex items-center gap-3 px-5 py-4 bg-primary/10 border border-primary/20 rounded-xl text-primary hover:bg-primary/20 transition-colors text-sm font-semibold">
                                        <MdAutoAwesome className="text-xl" />
                                        Generate AI Pages
                                    </button>
                                    <button onClick={() => setActiveTab('pages')}
                                        className="flex items-center gap-3 px-5 py-4 glass border border-white/10 rounded-xl text-white/70 hover:text-white hover:border-white/20 transition-colors text-sm font-semibold">
                                        <MdPages className="text-xl" />
                                        Manage Pages
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'pages' && <PageTable />}
                    {activeTab === 'generator' && <BulkGenerator />}
                    {activeTab === 'contacts' && (
                        <div className="glass border border-white/5 rounded-2xl p-6">
                            <p className="text-white/50">Contact submissions will appear here. Connect your Supabase database to view them.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
