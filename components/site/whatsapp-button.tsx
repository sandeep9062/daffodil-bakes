import { MessageCircle } from 'lucide-react'
import { contactInfo } from '@/lib/data'

export function WhatsAppButton() {
  return (
    <a
      href={contactInfo.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="group fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-pistachio p-4 text-chocolate shadow-lg shadow-chocolate/20 ring-4 ring-background transition hover:-translate-y-1 hover:shadow-xl focus-visible:ring-ring/50 outline-none md:bottom-8 md:right-8"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
      <span className="hidden pr-1 text-sm font-semibold md:inline">Chat on WhatsApp</span>
    </a>
  )
}
