import { WhatsappIcon } from "@/components/brand-icons"

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/917093694987"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
    >
      <WhatsappIcon className="h-5 w-5" />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  )
}
