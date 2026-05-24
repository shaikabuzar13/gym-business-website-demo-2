import { MessageCircle, Phone } from 'lucide-react';

const FloatingButtons = () => {
  return (
    <>
      {/* WhatsApp Button - Bottom Right */}
      <a
        href="https://wa.me/9440492924?text=Hi%2C%20I%20have%20a%20question%20about%20FitFox%20Studio."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 pulse-ring"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

      {/* Call Button - Bottom Left */}
      <a
        href="tel:9440492924"
        className="fixed bottom-6 left-6 z-50 bg-primary hover:bg-red-600 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 pulse-ring"
        aria-label="Call us"
      >
        <Phone size={28} />
      </a>
    </>
  );
};

export default FloatingButtons;
