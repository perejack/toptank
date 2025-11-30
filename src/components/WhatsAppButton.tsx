import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/254739588226"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-[#25D366] px-5 py-3 text-white shadow-elegant transition-all hover:scale-105 hover:shadow-glow md:px-6 md:py-4"
      whileHover={{ x: -5 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle className="h-6 w-6 md:h-7 md:w-7" />
      <span className="text-sm font-semibold md:text-base">Talk to us</span>
      
      {/* Pulse Animation */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
    </motion.a>
  );
};

export default WhatsAppButton;
