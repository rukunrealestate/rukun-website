'use client'

import WhatsAppIcon from '@/components/leads/WhatsAppIcon'
import { whatsappLink, track } from '@/lib/contact'
import type { Dictionary } from '@/lib/i18n'

// Main way for owners to reach us: WhatsApp with a ready message (the form stays below as a backup)
export default function OwnerWhatsApp({ t, at, area }: { t: Dictionary['leads']; at: string; area?: string }) {
  const message = t.ownerWaMsg.replace(' {at}', at ? ` ${at}` : '')
  return (
    <div>
      <h2 className="font-heading text-2xl font-semibold text-white mb-2">{t.ownerWaTitle}</h2>
      <p className="text-gray-400 text-sm leading-relaxed mb-5">{t.ownerWaText}</p>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer"
        onClick={() => track('whatsapp_click', { placement: 'owner_page', area })}
        className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb956] text-white font-semibold py-4 rounded-xl text-base transition-colors">
        <WhatsAppIcon size={20} /> {t.ownerWaCta}
      </a>
    </div>
  )
}
