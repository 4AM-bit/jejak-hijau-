import { MessageCircle } from 'lucide-react';

interface FloatingAiButtonProps {
  chatbotUrl: string;
  onChatbotClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function FloatingAiButton({
  chatbotUrl,
  onChatbotClick,
}: FloatingAiButtonProps) {
  return (
    <a
      href={chatbotUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onChatbotClick}
      aria-label="Mulai chat 1-on-1 dengan Zero Waste AI"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 sm:px-5 h-12 rounded-full bg-[#B5583A] hover:bg-[#97452B] text-white text-sm font-semibold shadow-lg transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3429]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Zero Waste AI</span>
      <span className="sm:hidden">Tanya AI</span>
    </a>
  );
}
