import { MessageCircleCode } from "lucide-react";

const WhatsAppWidget = ({
  phoneNumber = "+201018360530",
  message = "أحتاج إلى مساعدة في الموقع الطبي",
}) => {
  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(
      /[^0-9]/g,
      ""
    )}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="relative group">
        <div className="absolute right-19 top-1/2 transform -translate-y-1/2 bg-primary text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
          هل تريد المساعدة؟
          <div className="absolute top-1/2 right-0 transform translate-x-full -translate-y-1/2 border-4 border-transparent border-l-primary"></div>
        </div>

        <button
          onClick={handleWhatsAppClick}
          className="bg-primary/70 hover:bg-primary p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-pulse hover:animate-none cursor-pointer"
          aria-label="تواصل عبر واتساب"
        >
          <MessageCircleCode className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export default WhatsAppWidget;
