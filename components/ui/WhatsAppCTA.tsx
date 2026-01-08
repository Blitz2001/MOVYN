import { MessageCircle } from "lucide-react";

interface WhatsAppCTAProps {
    message?: string;
    label?: string;
    className?: string;
    minimal?: boolean;
}

export function WhatsAppCTA({
    message = "Hi, I'd like to book an assessment with MOVYN.",
    label = "Book via WhatsApp",
    minimal = false
}: WhatsAppCTAProps) {

    const phoneNumber = "94705589138"; // Kalani's number
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    if (minimal) {
        return (
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-brand-teal font-medium hover:underline"
            >
                <MessageCircle className="w-5 h-5" />
                <span>Chat now</span>
            </a>
        )
    }

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-lg font-medium hover:bg-[#20bd5a] transition-colors shadow-sm hover:shadow-md"
        >
            <MessageCircle className="w-5 h-5" />
            <span>{label}</span>
        </a>
    );
}
