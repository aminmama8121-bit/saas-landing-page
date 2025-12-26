/**
 * ============================================================================
 * FEATURES.JSX - СЕКЦИЯ ФУНКЦИЙ ПРОДУКТА
 * ============================================================================
 *
 * Показывает 6 ключевых функций продукта TaskFlow.
 * Каждая функция представлена карточкой с иконкой, заголовком и описанием.
 *
 * Макет:
 * - Desktop (lg+): 3 колонки
 * - Tablet (md): 2 колонки
 * - Mobile: 1 колонка
 *
 * Интерактивность:
 * - Hover-эффекты на карточках (увеличение тени, сдвиг иконки)
 * - Градиентный оверлей при наведении
 * - Появление ссылки "Learn more"
 *
 * ============================================================================
 */

// ============================================================================
// ИМПОРТЫ
// ============================================================================

// Иконки для каждой функции
import {
  CheckSquare,   // Управление задачами
  Users,         // Командная работа
  BarChart3,     // Аналитика
  Clock,         // Отслеживание времени
  FolderOpen,    // Файлы
  Smartphone,    // Мобильные приложения
} from 'lucide-react';

// ============================================================================
// ДАННЫЕ ФУНКЦИЙ
// ============================================================================

/**
 * Массив объектов с информацией о функциях
 * Каждый объект содержит:
 * - icon: компонент иконки из lucide-react
 * - title: заголовок функции
 * - description: подробное описание
 * - color: ключ цвета для стилизации
 */
const features = [
  {
    icon: CheckSquare,
    title: 'Task Management',
    description:
      'Create, organize, and prioritize tasks with ease. Set deadlines, add labels, and track progress across all your projects.',
    color: 'indigo',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description:
      'Work together seamlessly with real-time updates, comments, mentions, and shared workspaces for your entire team.',
    color: 'purple',
  },
  {
    icon: BarChart3,
    title: 'Real-time Analytics',
    description:
      'Get insights into team performance, project progress, and resource allocation with beautiful, actionable dashboards.',
    color: 'pink',
  },
  {
    icon: Clock,
    title: 'Time Tracking',
    description:
      'Log hours, set estimates, and analyze time spent on tasks. Generate detailed reports for clients and stakeholders.',
    color: 'blue',
  },
  {
    icon: FolderOpen,
    title: 'File Sharing',
    description:
      'Upload, preview, and share files directly within tasks. Keep all your project assets organized and accessible.',
    color: 'green',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description:
      'Stay productive on the go with our native iOS and Android apps. Full functionality, offline support included.',
    color: 'orange',
  },
];

// ============================================================================
// ЦВЕТОВЫЕ КЛАССЫ
// ============================================================================

/**
 * Объект с Tailwind классами для каждого цвета
 * Используется для динамической стилизации карточек
 *
 * Каждый цвет имеет:
 * - bg: фон для иконки
 * - text: цвет иконки
 * - gradient: градиент для hover-эффекта
 */
const colorClasses = {
  indigo: {
    bg: 'bg-indigo-100 dark:bg-indigo-900/30',       // Светлый фон / темный фон
    text: 'text-indigo-600 dark:text-indigo-400',    // Цвет иконки
    gradient: 'from-indigo-500 to-indigo-600',       // Градиент оверлея
  },
  purple: {
    bg: 'bg-purple-100 dark:bg-purple-900/30',
    text: 'text-purple-600 dark:text-purple-400',
    gradient: 'from-purple-500 to-purple-600',
  },
  pink: {
    bg: 'bg-pink-100 dark:bg-pink-900/30',
    text: 'text-pink-600 dark:text-pink-400',
    gradient: 'from-pink-500 to-pink-600',
  },
  blue: {
    bg: 'bg-blue-100 dark:bg-blue-900/30',
    text: 'text-blue-600 dark:text-blue-400',
    gradient: 'from-blue-500 to-blue-600',
  },
  green: {
    bg: 'bg-green-100 dark:bg-green-900/30',
    text: 'text-green-600 dark:text-green-400',
    gradient: 'from-green-500 to-green-600',
  },
  orange: {
    bg: 'bg-orange-100 dark:bg-orange-900/30',
    text: 'text-orange-600 dark:text-orange-400',
    gradient: 'from-orange-500 to-orange-600',
  },
};

// ============================================================================
// КОМПОНЕНТ FEATURES
// ============================================================================

/**
 * Компонент секции Features
 * Не принимает props - все данные захардкожены выше
 */
const Features = () => {
  return (
    /**
     * SECTION - контейнер секции
     *
     * id="features": якорь для навигации (#features)
     * py-20 lg:py-32: вертикальные отступы (адаптивные)
     * bg-gray-50 dark:bg-gray-900: серый фон (совпадает с волной Hero)
     */
    <section id="features" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================================================================ */}
        {/* ЗАГОЛОВОК СЕКЦИИ */}
        {/* ================================================================ */}

        {/*
          text-center: центрирование текста
          max-w-3xl mx-auto: ограничение ширины для читабельности
          mb-16 lg:mb-20: отступ снизу
        */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">

          {/* Бейдж "Features" */}
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-6">
            Features
          </div>

          {/* Заголовок с градиентным словом */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Everything you need to{' '}
            {/*
              gradient-text: кастомный класс из index.css
              Создает градиентный текст через background-clip
            */}
            <span className="gradient-text">succeed</span>
          </h2>

          {/* Подзаголовок */}
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Powerful features designed to help your team stay organized,
            collaborate effectively, and deliver projects on time.
          </p>
        </div>

        {/* ================================================================ */}
        {/* СЕТКА КАРТОЧЕК */}
        {/* ================================================================ */}

        {/*
          grid: CSS Grid
          grid-cols-1 md:grid-cols-2 lg:grid-cols-3: адаптивные колонки
          gap-6 lg:gap-8: отступы между карточками
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

          {/*
            .map() перебирает массив features
            index используется как ключ (можно было бы использовать title)
          */}
          {features.map((feature, index) => {
            // Получаем компонент иконки (это функция-компонент)
            const Icon = feature.icon;
            // Получаем классы для текущего цвета
            const colors = colorClasses[feature.color];

            return (
              /**
               * КАРТОЧКА ФУНКЦИИ
               *
               * group: позволяет стилизовать дочерние элементы при наведении
               * relative: для абсолютного позиционирования оверлея
               * overflow-hidden: скрываем оверлей выходящий за границы
               *
               * Hover-эффекты:
               * - shadow-sm -> shadow-xl: увеличение тени
               * - border меняет оттенок
               */
              <div
                key={index}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden"
              >

                {/*
                  ГРАДИЕНТНЫЙ ОВЕРЛЕЙ
                  Появляется при наведении на карточку
                  opacity-0 -> opacity-5: почти невидимый градиент
                */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                {/*
                  ИКОНКА В КОНТЕЙНЕРЕ
                  relative: поверх оверлея
                  group-hover:scale-110: увеличение на 10% при наведении
                */}
                <div
                  className={`relative w-14 h-14 ${colors.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  {/* Рендерим иконку как компонент */}
                  <Icon className={`w-7 h-7 ${colors.text}`} />
                </div>

                {/*
                  ЗАГОЛОВОК ФУНКЦИИ
                  relative: поверх оверлея
                */}
                <h3 className="relative text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>

                {/* ОПИСАНИЕ */}
                <p className="relative text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>

                {/*
                  ССЫЛКА "Learn more"
                  Появляется при наведении на карточку
                  opacity-0 -> opacity-100: от невидимого к видимому
                  translate-x-0 -> translate-x-2: сдвиг вправо
                */}
                <div className="relative mt-6 flex items-center text-sm font-medium text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                  Learn more
                  {/* Стрелка вправо (SVG) */}
                  <svg
                    className="ml-2 w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================================================================ */}
        {/* CTA ВНИЗУ СЕКЦИИ */}
        {/* ================================================================ */}

        <div className="mt-16 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            And many more features to explore...
          </p>
          <a
            href="#pricing"
            className="btn-primary"  // Кастомный класс кнопки
          >
            View All Features
          </a>
        </div>
      </div>
    </section>
  );
};

// Экспорт компонента
export default Features;
