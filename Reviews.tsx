import { motion } from 'motion/react';
import { useInView } from './hooks/useInView';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
}

export function Reviews() {
  const { ref, isInView } = useInView();
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      name: 'Олександр Коваленко',
      rating: 5,
      text: 'Неймовірна атмосфера та вишукана кухня! Стейк був приготований ідеально. Обов\'язково повернемось ще.',
      date: '15.11.2025',
      avatar: '👨'
    },
    {
      id: 2,
      name: 'Марія Петренко',
      rating: 5,
      text: 'Найкращий ресторан у місті! Персонал дуже уважний, а десерти просто божественні. Особливо сподобалось тірамісу.',
      date: '20.11.2025',
      avatar: '👩'
    },
    {
      id: 3,
      name: 'Ігор Шевченко',
      rating: 4,
      text: 'Чудовий інтер\'єр та смачна їжа. Ціни трохи високі, але якість того варта. Рекомендую паста карбонара!',
      date: '25.11.2025',
      avatar: '👨‍💼'
    },
    {
      id: 4,
      name: 'Анна Мельник',
      rating: 5,
      text: 'Святкували тут ювілей, все було на найвищому рівні! Дякуємо за незабутній вечір та увагу до деталей.',
      date: '28.11.2025',
      avatar: '👩‍🦰'
    }
  ]);

  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    text: ''
  });

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const review: Review = {
      id: reviews.length + 1,
      ...newReview,
      date: new Date().toLocaleDateString('uk-UA'),
      avatar: '👤'
    };
    setReviews([review, ...reviews]);
    setNewReview({ name: '', rating: 5, text: '' });
  };

  return (
    <section ref={ref} className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="mb-4">Відгуки наших гостей</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Дізнайтесь, що кажуть наші відвідувачі про RestaurantLux
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="mb-4 md:mb-6"
            >
              Залиште свій відгук
            </motion.h3>
            <motion.form
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              onSubmit={handleSubmitReview}
              className="bg-card p-4 md:p-6 rounded-2xl border border-border space-y-3 md:space-y-4"
            >
              <div>
                <label className="mb-2 block text-sm md:text-base">Ваше ім'я</label>
                <input
                  type="text"
                  required
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  placeholder="Введіть ваше ім'я"
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-colors text-sm md:text-base"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm md:text-base">Оцінка</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      type="button"
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                    >
                      <Star
                        size={28}
                        className={`transition-colors md:w-8 md:h-8 ${
                          star <= newReview.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-muted'
                        }`}
                      />
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm md:text-base">Ваш відгук</label>
                <textarea
                  required
                  value={newReview.text}
                  onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                  placeholder="Поділіться своїми враженнями..."
                  rows={4}
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-colors resize-none text-sm md:text-base"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-2.5 md:py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors text-sm md:text-base"
              >
                Опублікувати відгук
              </motion.button>
            </motion.form>
          </div>

          <div>
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="mb-4 md:mb-6"
            >
              Останні відгуки
            </motion.h3>
            <div className="space-y-3 md:space-y-4 max-h-[500px] md:max-h-[600px] overflow-y-auto pr-2">
              {reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-card p-4 md:p-6 rounded-2xl border border-border relative"
                >
                  <Quote className="absolute top-3 right-3 md:top-4 md:right-4 text-muted/20" size={28} />
                  
                  <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-lg md:text-xl">
                      <span>{review.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="mb-1 text-sm md:text-base truncate">{review.name}</h4>
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={`${
                                i < review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-muted'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-muted-foreground text-xs md:text-sm">• {review.date}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground relative z-10 text-sm md:text-base">{review.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-8 md:mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 md:gap-8 bg-card px-6 md:px-8 py-4 md:py-6 rounded-2xl border border-border">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Star className="fill-yellow-400 text-yellow-400" size={28} />
                <span className="text-primary text-lg md:text-xl">4.8</span>
              </div>
              <p className="text-muted-foreground text-xs md:text-sm">Середня оцінка</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div>
              <p className="text-primary mb-2 text-lg md:text-xl">{reviews.length}</p>
              <p className="text-muted-foreground text-xs md:text-sm">Відгуків</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}