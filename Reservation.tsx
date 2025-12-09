import { motion, AnimatePresence } from 'motion/react';
import { useInView } from './hooks/useInView';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface Table {
  id: number;
  number: number;
  seats: number;
  available: boolean;
}

export function Reservation() {
  const { ref, isInView } = useInView();
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '',
    name: '',
    phone: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const tables: Table[] = [
    { id: 1, number: 1, seats: 2, available: true },
    { id: 2, number: 2, seats: 4, available: true },
    { id: 3, number: 3, seats: 2, available: false },
    { id: 4, number: 4, seats: 6, available: true },
    { id: 5, number: 5, seats: 4, available: true },
    { id: 6, number: 6, seats: 8, available: false },
    { id: 7, number: 7, seats: 2, available: true },
    { id: 8, number: 8, seats: 4, available: true },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setSelectedTable(null);
      setFormData({ date: '', time: '', guests: '', name: '', phone: '' });
    }, 3000);
  };

  return (
    <section ref={ref} className="py-12 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="mb-4">Бронювання столика</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Оберіть зручний столик та час для вашого візиту
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3 className="mb-4 md:mb-6">Виберіть столик</h3>
            <div className="grid grid-cols-4 gap-2 md:gap-4">
              {tables.map((table, index) => (
                <motion.button
                  key={table.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.05 * index }}
                  whileHover={table.available ? { scale: 1.1 } : {}}
                  whileTap={table.available ? { scale: 0.95 } : {}}
                  onClick={() => table.available && setSelectedTable(table.id)}
                  disabled={!table.available}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-1 md:gap-2 transition-all text-xs md:text-base ${
                    selectedTable === table.id
                      ? 'bg-primary text-primary-foreground scale-110'
                      : table.available
                      ? 'bg-secondary hover:bg-accent'
                      : 'bg-muted opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div className="relative">
                    <div className={`w-8 h-8 md:w-12 md:h-12 rounded-lg ${
                      selectedTable === table.id ? 'bg-primary-foreground/20' : 'bg-background'
                    } flex items-center justify-center text-sm md:text-base`}>
                      {table.number}
                    </div>
                    {!table.available && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-2 h-2 md:w-3 md:h-3 bg-destructive rounded-full"
                      />
                    )}
                  </div>
                  <span className="flex items-center gap-1">
                    <Users size={12} className="md:hidden" />
                    <Users size={14} className="hidden md:block" />
                    {table.seats}
                  </span>
                </motion.button>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-4 md:mt-6 flex flex-wrap items-start gap-3 md:gap-4 text-xs md:text-sm"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded bg-primary" />
                <span>Вибраний</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded bg-secondary" />
                <span>Доступний</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded bg-muted relative">
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full" />
                </div>
                <span>Заброньований</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <h3 className="mb-4 md:mb-6">Деталі бронювання</h3>
            <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
              <div>
                <label className="flex items-center gap-2 mb-2 text-sm md:text-base">
                  <Calendar size={18} />
                  Дата
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-colors text-sm md:text-base"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 mb-2 text-sm md:text-base">
                  <Clock size={18} />
                  Час
                </label>
                <input
                  type="time"
                  required
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-colors text-sm md:text-base"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 mb-2 text-sm md:text-base">
                  <Users size={18} />
                  Кількість гостей
                </label>
                <select
                  required
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-colors text-sm md:text-base"
                >
                  <option value="">Оберіть кількість</option>
                  <option value="1">1 гість</option>
                  <option value="2">2 гості</option>
                  <option value="3">3 гості</option>
                  <option value="4">4 гості</option>
                  <option value="5">5 гостей</option>
                  <option value="6">6 гостей</option>
                  <option value="7">7 гостей</option>
                  <option value="8">8+ гостей</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm md:text-base">Ім'я</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ваше ім'я"
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-colors text-sm md:text-base"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm md:text-base">Телефон</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+380 XX XXX XX XX"
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-colors text-sm md:text-base"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={!selectedTable}
                className="w-full py-2.5 md:py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
              >
                Забронювати столик
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="bg-background p-8 rounded-2xl shadow-2xl text-center max-w-md mx-4"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', damping: 15 }}
              >
                <CheckCircle className="mx-auto mb-4 text-green-500" size={64} />
              </motion.div>
              <h3 className="mb-2">Успішно заброньовано!</h3>
              <p className="text-muted-foreground">
                Ми надіслали підтвердження на ваш номер телефону
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}