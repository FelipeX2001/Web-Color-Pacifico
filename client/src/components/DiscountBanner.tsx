import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function DiscountBanner() {
  const { t } = useLanguage();
  return (
    <section className="bg-gradient-to-r from-gold to-yellow-600 py-4">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-white text-lg md:text-xl font-bold">
            {t('discount.text').split('"Pacifico2025"').map((part, index) => (
              index === 0 ? (
                <span key={index}>
                  {part}<span className="bg-white text-gold px-3 py-1 rounded-md font-black">"Pacifico2025"</span>
                </span>
              ) : (
                <span key={index} className="underline">{part}</span>
              )
            ))}
          </p>
        </motion.div>
      </div>
    </section>
  );
}