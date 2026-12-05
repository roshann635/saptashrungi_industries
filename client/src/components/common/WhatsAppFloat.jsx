import { MessageCircle } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

const WhatsAppFloat = () => {
  const { getWhatsAppLink } = useSite();
  const whatsappUrl = getWhatsAppLink('Hello Saptashrungi Furniture, I would like to inquire about your furniture products.');

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
    >
      <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
      <span className="absolute right-16 bg-forest-dark text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none hidden md:block">
        Chat with us on WhatsApp
      </span>
      <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
      </span>
    </a>
  );
};

export default WhatsAppFloat;
