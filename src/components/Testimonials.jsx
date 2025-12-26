/**
 * ============================================================================
 * TESTIMONIALS.JSX - СЕКЦИЯ ОТЗЫВОВ КЛИЕНТОВ
 * ============================================================================
 *
 * Социальное доказательство - отзывы реальных клиентов.
 * Помогает убедить посетителей в качестве продукта.
 *
 * Элементы:
 * - 3 карточки с отзывами
 * - Фото, имя, должность клиента
 * - 5-звездочный рейтинг
 * - Статистика (10K+ teams, 99.9% uptime и т.д.)
 *
 * ============================================================================
 */

// ============================================================================
// ИМПОРТЫ
// ============================================================================

import {
  Star,   // Иконка звезды для рейтинга
  Quote   // Иконка кавычек для декора
} from 'lucide-react';

// ============================================================================
// ДАННЫЕ ОТЗЫВОВ
// ============================================================================

/**
 * Массив отзывов клиентов
 *
 * Каждый отзыв содержит:
 * - quote: текст отзыва
 * - name: имя клиента
 * - position: должность
 * - company: название компании
 * - image: URL фото (Unsplash)
 * - rating: количество звезд (1-5)
 */
const testimonials = [
  {
    quote:
      "TaskFlow has completely transformed how our team works. We've seen a 40% increase in productivity since switching. The real-time collaboration features are game-changing.",
    name: 'Sarah Chen',
    position: 'Head of Product',
    company: 'TechStart Inc.',
    // Unsplash предоставляет бесплатные фото по URL с параметрами
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    rating: 5,
  },
  {
    quote:
      "The best project management tool we've ever used. Clean interface, powerful features, and incredible support. Our clients love the transparency it provides.",
    name: 'Michael Rodriguez',
    position: 'CEO',
    company: 'DesignCraft Agency',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 5,
  },
  {
    quote:
      "We switched from three different tools to just TaskFlow. It handles everything - tasks, docs, and team communication. Worth every penny of the investment.",
    name: 'Emily Watson',
    position: 'Operations Director',
    company: 'ScaleUp Solutions',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    rating: 5,
  },
];

// ============================================================================
// КОМПОНЕНТ TESTIMONIALS
// ============================================================================

/**
 * Компонент секции Testimonials
 * Не принимает props
 */
const Testimonials = () => {
  return (
    /**
     * SECTION - контейнер секции
     * id="testimonials": якорь для навигации
     */
    <section id="testimonials" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================================================================ */}
        {/* ЗАГОЛОВОК СЕКЦИИ */}
        {/* ================================================================ */}

        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          {/* Бейдж */}
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-6">
            Testimonials
          </div>

          {/* Заголовок */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Loved by teams{' '}
            <span className="gradient-text">everywhere</span>
          </h2>

          {/* Подзаголовок */}
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Don't just take our word for it. Here's what our customers have to
            say about TaskFlow.
          </p>
        </div>

        {/* ================================================================ */}
        {/* СЕТКА ОТЗЫВОВ */}
        {/* ================================================================ */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">

          {testimonials.map((testimonial, index) => (
            /**
             * КАРТОЧКА ОТЗЫВА
             *
             * group: для hover-эффектов
             * hover:shadow-xl: увеличение тени при наведении
             */
            <div
              key={index}
              className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 group"
            >

              {/*
                ДЕКОРАТИВНАЯ ИКОНКА КАВЫЧЕК
                Большая полупрозрачная иконка в правом верхнем углу
                Становится более заметной при наведении
              */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
              </div>

              {/* ========================================================== */}
              {/* РЕЙТИНГ (5 звезд) */}
              {/* ========================================================== */}

              <div className="flex gap-1 mb-6">
                {/*
                  [...Array(testimonial.rating)] создает массив нужной длины
                  Затем .map() рендерит звезды
                  fill-yellow-400: закрашенная звезда
                */}
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* ========================================================== */}
              {/* ТЕКСТ ОТЗЫВА */}
              {/* ========================================================== */}

              {/*
                blockquote: семантический тег для цитаты
                leading-relaxed: увеличенный межстрочный интервал
              */}
              <blockquote className="text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                "{testimonial.quote}"
              </blockquote>

              {/* ========================================================== */}
              {/* ИНФОРМАЦИЯ ОБ АВТОРЕ */}
              {/* ========================================================== */}

              <div className="flex items-center">
                {/*
                  Фото автора
                  object-cover: фото заполняет контейнер сохраняя пропорции
                  ring-2: тонкая рамка вокруг фото
                */}
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4 ring-2 ring-indigo-100 dark:ring-indigo-900"
                />
                <div>
                  {/* Имя */}
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </div>
                  {/* Должность и компания */}
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.position}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================================================================ */}
        {/* СТАТИСТИКА */}
        {/* ================================================================ */}

        {/*
          Ряд с ключевыми метриками
          Создает доверие к продукту
        */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '10K+', label: 'Active Teams' },
            { value: '500K+', label: 'Tasks Completed' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '4.9/5', label: 'User Rating' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              {/* Большое значение с градиентом */}
              <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              {/* Подпись */}
              <div className="text-gray-600 dark:text-gray-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Экспорт компонента
export default Testimonials;
