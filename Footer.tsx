import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-6 md:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-primary-foreground mb-3 md:mb-4 text-lg md:text-xl">RestaurantLux</h3>
            <p className="text-primary-foreground/80 text-sm md:text-base">
              Вишукана кухня та незабутня атмосфера для особливих моментів вашого життя.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-primary-foreground mb-3 md:mb-4">Контакти</h4>
            <div className="space-y-2 md:space-y-3 text-primary-foreground/80 text-sm md:text-base">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>вул. Хрещатик, 1, Київ, 01001</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+380 44 123 45 67</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span className="break-all">info@restaurantlux.ua</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-primary-foreground mb-3 md:mb-4">Графік роботи</h4>
            <div className="space-y-2 text-primary-foreground/80 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>Пн-Чт: 11:00 - 23:00</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>Пт-Сб: 11:00 - 01:00</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>Нд: 12:00 - 22:00</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-primary-foreground mb-3 md:mb-4">Соцмережі</h4>
            <div className="flex gap-3 md:gap-4">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="#"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              >
                <Instagram size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="#"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              >
                <Facebook size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="#"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              >
                <Twitter size={18} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="pt-6 md:pt-8 border-t border-primary-foreground/20 text-center text-primary-foreground/60 text-sm md:text-base"
        >
          <p>© 2025 RestaurantLux. Всі права захищені.</p>
        </motion.div>
      </div>
    </footer>
  );
}