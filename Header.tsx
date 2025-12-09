import { Moon, Sun, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  cartCount: number;
  setShowCart: (show: boolean) => void;
}

export function Header({ theme, toggleTheme, activeSection, setActiveSection, cartCount, setShowCart }: HeaderProps) {
  const menuItems = [
    { id: 'home', label: 'Головна' },
    { id: 'about', label: 'Про нас' },
    { id: 'menu', label: 'Меню' },
    { id: 'reservation', label: 'Бронювання' },
    { id: 'reviews', label: 'Відгуки' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border"
    >
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="cursor-pointer text-xl md:text-2xl"
            onClick={() => setActiveSection('home')}
          >
            <span className="hidden sm:inline">🍽️ RestaurantLux</span>
            <span className="sm:hidden">🍽️ RL</span>
          </motion.div>

          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => setActiveSection(item.id)}
                className={`relative transition-colors ${
                  activeSection === item.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-full bg-secondary hover:bg-accent transition-colors"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowCart(true)}
              className="relative p-2 rounded-full bg-secondary hover:bg-accent transition-colors"
            >
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>

        <nav className="md:hidden flex items-center gap-2 mt-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`whitespace-nowrap px-3 py-1.5 text-sm rounded-lg transition-colors flex-shrink-0 ${
                activeSection === item.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}