import { MessageCircle } from "lucide-react";

export default function WhatsAppChatButton() {
  return (
    <a
      href="https://wa.me/2348021622848?text=Hello%20Lavante!%20I%20have%20a%20question."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl sm:bottom-6"
      aria-label="Chat with Lavante on WhatsApp"
    >
      <MessageCircle size={26} />
    </a>
  );
}
