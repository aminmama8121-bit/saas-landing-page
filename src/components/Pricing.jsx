/**
 * ============================================================================
 * PRICING.JSX - СЕКЦИЯ ТАРИФНЫХ ПЛАНОВ
 * ============================================================================
 *
 * Показывает 3 тарифных плана: Starter, Pro, Enterprise.
 * План "Pro" выделен как "Most Popular" (рекомендуемый).
 *
 * Структура каждого плана:
 * - Название и описание
 * - Цена (за месяц)
 * - Список включенных/исключенных функций
 * - CTA-кнопка
 *
 * Props:
 * @param {function} onAuthClick - функция для открытия модального окна
 *
 * ============================================================================
 */

// ============================================================================
// ИМПОРТЫ
// ============================================================================

import {
  Check,      // Галочка (функция включена)
  X,          // Крестик (функция не включена)
  Sparkles    // Искры (для бейджа "Most Popular")
} from 'lucide-react';

// ============================================================================
// ДАННЫЕ ТАРИФНЫХ ПЛАНОВ
// ============================================================================

/**
 * Массив объектов с информацией о тарифах
 *
 * Каждый план содержит:
 * - name: название плана
 * - description: краткое описание
 * - price: цена в долларах
 * - period: период оплаты
 * - features: массив функций с флагом included
 * - cta: текст кнопки
 * - popular: выделенный план или нет
 */
const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small teams getting started',
    price: 9,
    period: 'month',
    features: [
      { text: 'Up to 5 projects', included: true },
      { text: 'Up to 10 team members', included: true },
      { text: 'Basic analytics', included: true },
      { text: '5GB storage', included: true },
      { text: 'Email support', included: true },
      { text: 'API access', included: false },       // Недоступно
      { text: 'Custom integrations', included: false },
      { text: 'Priority support', included: false },
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Pro',
    description: 'Best for growing teams and businesses',
    price: 29,
    period: 'month',
    features: [
      { text: 'Unlimited projects', included: true },
      { text: 'Up to 50 team members', included: true },
      { text: 'Advanced analytics', included: true },
      { text: '100GB storage', included: true },
      { text: 'Priority email support', included: true },
      { text: 'API access', included: true },
      { text: 'Custom integrations', included: true },
      { text: 'Priority support', included: false },  // Только в Enterprise
    ],
    cta: 'Start Free Trial',
    popular: true,  // ВЫДЕЛЕННЫЙ ПЛАН
  },
  {
    name: 'Enterprise',
    description: 'For large organizations with custom needs',
    price: 99,
    period: 'month',
    features: [
      { text: 'Unlimited everything', included: true },
      { text: 'Unlimited team members', included: true },
      { text: 'Custom analytics & reports', included: true },
      { text: 'Unlimited storage', included: true },
      { text: '24/7 phone & email support', included: true },
      { text: 'Full API access', included: true },
      { text: 'Custom integrations', included: true },
      { text: 'Dedicated account manager', included: true },  // Все включено
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

// ============================================================================
// КОМПОНЕНТ PRICING
// ============================================================================

/**
 * Компонент секции Pricing
 *
 * @param {Object} props
 * @param {function} props.onAuthClick - открывает модалку авторизации
 */
const Pricing = ({ onAuthClick }) => {
  return (
    /**
     * SECTION - контейнер секции
     *
     * id="pricing": якорь для навигации
     * bg-white dark:bg-gray-800: белый/темный фон
     */
    <section id="pricing" className="py-20 lg:py-32 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================================================================ */}
        {/* ЗАГОЛОВОК СЕКЦИИ */}
        {/* ================================================================ */}

        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          {/* Бейдж */}
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-6">
            Pricing
          </div>

          {/* Заголовок */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Simple, transparent{' '}
            <span className="gradient-text">pricing</span>
          </h2>

          {/* Подзаголовок */}
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Choose the perfect plan for your team. All plans include a 14-day
            free trial with no credit card required.
          </p>
        </div>

        {/* ================================================================ */}
        {/* СЕТКА ТАРИФНЫХ КАРТОЧЕК */}
        {/* ================================================================ */}

        {/*
          grid-cols-1 md:grid-cols-3: 1 колонка -> 3 колонки
          gap-8 lg:gap-6: отступы между карточками
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6">

          {plans.map((plan, index) => (
            /**
             * КАРТОЧКА ТАРИФА
             *
             * Условные стили зависят от plan.popular:
             * - popular=true: градиентный фон, белый текст, увеличенный масштаб
             * - popular=false: серый фон, темный текст
             *
             * scale-105 lg:scale-110: увеличение популярного плана
             * z-10: популярный план поверх соседних
             */
            <div
              key={index}
              className={`relative rounded-2xl lg:rounded-3xl p-6 lg:p-8 transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white shadow-2xl scale-105 lg:scale-110 z-10'
                  : 'bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:shadow-xl'
              }`}
            >

              {/* ========================================================== */}
              {/* БЕЙДЖ "MOST POPULAR" (только для популярного плана) */}
              {/* ========================================================== */}

              {plan.popular && (
                /**
                 * Абсолютное позиционирование сверху по центру
                 * -top-4: выезжает за пределы карточки
                 * -translate-x-1/2: центрирование по горизонтали
                 */
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center px-4 py-1.5 bg-white rounded-full shadow-lg">
                    <Sparkles className="w-4 h-4 text-yellow-500 mr-1.5" />
                    <span className="text-sm font-semibold text-gray-900">
                      Most Popular
                    </span>
                  </div>
                </div>
              )}

              {/* ========================================================== */}
              {/* ЗАГОЛОВОК ПЛАНА */}
              {/* ========================================================== */}

              <div className="mb-8">
                <h3
                  className={`text-xl font-bold mb-2 ${
                    plan.popular ? 'text-white' : 'text-gray-900 dark:text-white'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm ${
                    plan.popular ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              {/* ========================================================== */}
              {/* ЦЕНА */}
              {/* ========================================================== */}

              <div className="mb-8">
                {/* Основная цена */}
                <div className="flex items-baseline">
                  <span
                    className={`text-4xl lg:text-5xl font-bold ${
                      plan.popular ? 'text-white' : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    ${plan.price}
                  </span>
                  <span
                    className={`ml-2 ${
                      plan.popular ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    / {plan.period}
                  </span>
                </div>

                {/* Подпись о годовой оплате */}
                <p
                  className={`text-sm mt-2 ${
                    plan.popular ? 'text-white/60' : 'text-gray-500 dark:text-gray-500'
                  }`}
                >
                  Billed annually (save 20%)
                </p>
              </div>

              {/* ========================================================== */}
              {/* СПИСОК ФУНКЦИЙ */}
              {/* ========================================================== */}

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">

                    {/* Иконка: галочка если включено, крестик если нет */}
                    {feature.included ? (
                      <Check
                        className={`w-5 h-5 mr-3 flex-shrink-0 mt-0.5 ${
                          plan.popular ? 'text-white' : 'text-green-500'
                        }`}
                      />
                    ) : (
                      <X
                        className={`w-5 h-5 mr-3 flex-shrink-0 mt-0.5 ${
                          plan.popular ? 'text-white/40' : 'text-gray-300 dark:text-gray-600'
                        }`}
                      />
                    )}

                    {/* Текст функции */}
                    <span
                      className={`text-sm ${
                        feature.included
                          ? plan.popular
                            ? 'text-white'                            // Популярный + включено
                            : 'text-gray-700 dark:text-gray-300'      // Обычный + включено
                          : plan.popular
                          ? 'text-white/40'                           // Популярный + не включено
                          : 'text-gray-400 dark:text-gray-600'        // Обычный + не включено
                      }`}
                    >
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* ========================================================== */}
              {/* CTA КНОПКА */}
              {/* ========================================================== */}

              <button
                onClick={() => onAuthClick('signup')}  // Открываем модалку
                className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-white text-indigo-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                    : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* ================================================================ */}
        {/* ЛОГОТИПЫ КОМПАНИЙ (социальное доказательство) */}
        {/* ================================================================ */}

        <div className="mt-16 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Trusted by 10,000+ teams worldwide
          </p>

          {/*
            Логотипы (placeholder текстом)
            В реальном проекте здесь были бы SVG логотипы
            opacity-50: полупрозрачные для ненавязчивости
          */}
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12 opacity-50 dark:opacity-30">
            {['Google', 'Microsoft', 'Spotify', 'Airbnb', 'Uber'].map((company) => (
              <div
                key={company}
                className="text-xl lg:text-2xl font-bold text-gray-400 dark:text-gray-600"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Экспорт компонента
export default Pricing;
