import { useState } from 'react';
import { AiConsultationSection } from './components/AiConsultationSection';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CommunitySection } from './components/CommunitySection';
import { EducationSection } from './components/EducationSection';
import {
  ExternalLinkModal,
  type ExternalLinkTarget,
} from './components/ExternalLinkModal';
import { FloatingAiButton } from './components/FloatingAiButton';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { ZeroWasteChatDrawer } from './components/ZeroWasteChatDrawer';
import {
  EXTERNAL_LINKS,
  isPlaceholderUrl,
  type EcoProduct,
} from './data/campaignData';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const [chatbotUrl, setChatbotUrl] = useState(EXTERNAL_LINKS.chatbotUrl);
  const [instagramUrl, setInstagramUrl] = useState(EXTERNAL_LINKS.instagramUrl);
  const [modalTarget, setModalTarget] = useState<ExternalLinkTarget>(null);

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleAddToCart = (product: EcoProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleChatbotClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsChatOpen(true);
  };

  const handleInstagramClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholderUrl(instagramUrl)) {
      e.preventDefault();
      setModalTarget('instagram');
    }
  };

  const handleSaveCustomUrl = (target: 'chatbot' | 'instagram', url: string) => {
    if (target === 'chatbot') {
      setChatbotUrl(url);
    } else {
      setInstagramUrl(url);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#1C2620]">
      <Navbar chatbotUrl={chatbotUrl} onChatbotClick={handleChatbotClick} />

      <main className="flex-1">
        <HeroSection
          chatbotUrl={chatbotUrl}
          onChatbotClick={handleChatbotClick}
        />

        <EducationSection />

        <ProductCatalog
          onAddToCart={handleAddToCart}
          cartItemCount={cartItemCount}
          cartSubtotal={cartSubtotal}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <AiConsultationSection
          chatbotUrl={chatbotUrl}
          onChatbotClick={handleChatbotClick}
        />

        <CommunitySection
          instagramUrl={instagramUrl}
          onInstagramClick={handleInstagramClick}
        />
      </main>

      <Footer
        chatbotUrl={chatbotUrl}
        instagramUrl={instagramUrl}
        onChatbotClick={handleChatbotClick}
        onInstagramClick={handleInstagramClick}
      />

      <FloatingAiButton
        chatbotUrl={chatbotUrl}
        onChatbotClick={handleChatbotClick}
      />

      <ZeroWasteChatDrawer
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ExternalLinkModal
        target={modalTarget}
        currentUrl={modalTarget === 'instagram' ? instagramUrl : chatbotUrl}
        onClose={() => setModalTarget(null)}
        onSaveCustomUrl={handleSaveCustomUrl}
      />
    </div>
  );
}
