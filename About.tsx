import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useInView } from './hooks/useInView';
import { Award, Users, Clock, ChefHat } from 'lucide-react';

export function About() {
  const { ref, isInView } = useInView();

  const features = [
    {
      icon: Award,
      title: 'Нагороджені страви',
      description: 'Отримали 3 зірки Michelin за вишуканість'
    },
    {
      icon: ChefHat,
      title: 'Досвідчені шеф-кухарі',
      description: 'Команда професіоналів світового рівня'
    },
    {
      icon: Users,
      title: 'Атмосферний інтер\'єр',
      description: 'Сучасний дизайн для незабутніх вечорів'
    },
    {
      icon: Clock,
      title: 'Завжди свіжі продукти',
      description: 'Щоденні поставки від локальних фермерів'
    }
  ];

  return (
    <section ref={ref} className="py-12 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl overflow-hidden shadow-2xl"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1755811248279-1ab13b7d4384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZm9vZCUyMHBsYXRpbmd8ZW58MXx8fHwxNzY0NzY4NTgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Gourmet Food"
                className="w-full h-[300px] md:h-[500px] object-cover"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="mb-4 md:mb-6"
            >
              Про наш ресторан
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground mb-6 md:mb-8"
            >
              RestaurantLux - це простір, де кулінарне мистецтво зустрічається з виняткової атмосферою. 
              Ми пропонуємо вишукані страви міжнародної кухні, приготовані з найкращих інгредієнтів.
              Наша місія - створити незабутній гастрономічний досвід для кожного гостя.
            </motion.p>

            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-start gap-2 md:gap-3 p-3 md:p-4 rounded-xl bg-background/50 backdrop-blur-sm border border-border/50"
                  >
                    <div className="p-1.5 md:p-2 rounded-lg bg-primary text-primary-foreground flex-shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="mb-1">{feature.title}</h4>
                      <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}