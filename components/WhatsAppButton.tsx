'use client'

import { motion } from 'framer-motion'
import { MdWhatsapp } from 'react-icons/md'
import siteConfig from '@/config/site.config.json'

export function WhatsAppButton() {
    const href = `https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, '')}?text=Hi%20TheGetNow!%20I%27m%20interested%20in%20your%20services.`

    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] transition-all duration-300 group"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2, duration: 0.4, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
        >
            {/* Pulsing ring */}
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
            <MdWhatsapp className="text-3xl text-white relative z-10" />
        </motion.a>
    )
}
