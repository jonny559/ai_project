import { notFound } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { generateMetadata as genMeta } from '@/lib/seo'
import type { Metadata } from 'next'
import { MdCalendarToday, MdPerson } from 'react-icons/md'
import Link from 'next/link'

interface PageProps {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params
    const supabase = await createServerSupabaseClient()
    const { data: blog } = await supabase.from('blogs').select('*').eq('slug', slug).single()
    if (!blog) return genMeta({ title: 'Blog Post Not Found' })
    return genMeta({ title: blog.title, description: blog.excerpt, slug: `blog/${slug}` })
}

export default async function BlogPage({ params }: PageProps) {
    const { slug } = await params
    const supabase = await createServerSupabaseClient()
    const { data: blog } = await supabase.from('blogs').select('*').eq('slug', slug).single()

    if (!blog) notFound()

    return (
        <article className="pt-24 pb-20">
            <div className="container-custom max-w-3xl">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-white/40 mb-8">
                    <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    <span>/</span>
                    <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
                    <span>/</span>
                    <span className="text-white/60 truncate">{blog.title}</span>
                </div>

                {/* Category */}
                {blog.category && (
                    <span className="px-3 py-1 text-xs font-semibold text-primary bg-primary/10 border border-primary/20 rounded-full mb-6 inline-block">
                        {blog.category}
                    </span>
                )}

                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                    {blog.title}
                </h1>

                {/* Meta */}
                <div className="flex items-center gap-6 text-sm text-white/40 mb-10 pb-10 border-b border-white/10">
                    <span className="flex items-center gap-1.5"><MdPerson className="text-primary" /> {blog.author || 'TheGetNow Team'}</span>
                    <span className="flex items-center gap-1.5"><MdCalendarToday className="text-primary" /> {new Date(blog.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>

                {/* Content */}
                <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed">
                    {blog.excerpt && <p className="text-xl text-white/80 font-medium mb-6">{blog.excerpt}</p>}
                    {typeof blog.content_json === 'object' ? (
                        <pre className="whitespace-pre-wrap text-sm">{JSON.stringify(blog.content_json, null, 2)}</pre>
                    ) : (
                        <p>{String(blog.content_json)}</p>
                    )}
                </div>
            </div>
        </article>
    )
}
