import { generateMetadata as genMeta } from '@/lib/seo'
import { ContactForm } from '@/components/ContactForm'
import type { Metadata } from 'next'
import { MdEmail, MdPhone, MdWhatsapp, MdLocationOn } from 'react-icons/md'
import { FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa'
import siteConfig from '@/config/site.config.json'

export const metadata: Metadata = genMeta({
    title: 'Contact Us – Get Your Free Strategy Call',
    description: 'Ready to execute growth? Contact TheGetNow for a free strategy call. We respond within 24 hours.',
    slug: 'contact',
})

export default function ContactPage() {
    return (
        <div className="pt-24 pb-20 min-h-screen">
            <div className="container-custom">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-4">Get In Touch</p>
                    <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
                        Let's Build Something <br /><span className="text-gradient">Remarkable</span>
                    </h1>
                    <p className="text-white/50 max-w-xl mx-auto text-lg">
                        First strategy session is completely free. We respond to all inquiries within 24 hours.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                    {/* Left info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="glass border border-white/5 rounded-2xl p-6">
                            <h2 className="font-display font-bold text-white text-xl mb-6">Contact Details</h2>
                            <div className="space-y-4">
                                {[
                                    { icon: MdEmail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                                    { icon: MdPhone, label: 'Phone', value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
                                    { icon: MdWhatsapp, label: 'WhatsApp', value: 'Message us directly', href: `https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, '')}` },
                                    { icon: MdLocationOn, label: 'Address', value: `${siteConfig.address.city}, ${siteConfig.address.state}`, href: '#' },
                                ].map(({ icon: Icon, label, value, href }) => (
                                    <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                                        className="flex items-start gap-4 group">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                                            <Icon className="text-primary text-lg" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-white/40 uppercase tracking-wide">{label}</p>
                                            <p className="text-white/80 group-hover:text-primary transition-colors text-sm">{value}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="glass border border-white/5 rounded-2xl p-6">
                            <h3 className="text-sm font-semibold text-white/60 mb-4">Follow Us</h3>
                            <div className="flex gap-3">
                                {[
                                    { icon: FaTwitter, href: siteConfig.social.twitter },
                                    { icon: FaLinkedinIn, href: siteConfig.social.linkedin },
                                    { icon: FaInstagram, href: siteConfig.social.instagram },
                                ].map(({ icon: Icon, href }, i) => (
                                    <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                                        className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/40 hover:text-primary hover:border-primary/30 border border-white/10 transition-all duration-200">
                                        <Icon className="text-sm" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="glass border border-primary/20 rounded-2xl p-6 bg-primary/5">
                            <h3 className="font-display font-bold text-white mb-2">⚡ Fast Response</h3>
                            <p className="text-sm text-white/60">We respond to all inquiries within 24 hours. For urgent matters, WhatsApp us directly.</p>
                        </div>
                    </div>

                    {/* Right form */}
                    <div className="lg:col-span-3">
                        <div className="glass border border-white/5 rounded-3xl p-8">
                            <h2 className="font-display font-bold text-white text-2xl mb-6">Send Us a Message</h2>
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
