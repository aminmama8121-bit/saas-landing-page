/**
 * ============================================================================
 * FAQ.JSX - СЕКЦИЯ ЧАСТО ЗАДАВАЕМЫХ ВОПРОСОВ
 * ============================================================================
 *
 * Аккордеон с вопросами и ответами.
 * Помогает снять типичные возражения посетителей.
 *
 * Функциональность:
 * - Клик по вопросу разворачивает/сворачивает ответ
 * - Только один ответ может быть открыт одновременно
 * - Плавная анимация открытия/закрытия
 * - CTA-блок "Still have questions?" внизу
 *
 * ============================================================================
 */

// ============================================================================
// ИМПОРТЫ
// ============================================================================

import { useState } from 'react';  // Для управления состоянием открытого вопроса

import {
  ChevronDown,  // Стрелка вниз (индикатор разворачивания)
  HelpCircle    // Иконка вопроса (для бейджа)
} from 'lucide-react';

// ============================================================================
// ДАННЫЕ FAQ
// ============================================================================

/**
 * Массив вопросов и ответов
 *
 * Каждый элемент содержит:
 * - question: текст вопроса
 * - answer: текст ответа
 */
const faqs = [
  {
    question: 'How does the 14-day free trial work?',
    answer:
      'You can sign up for any plan and get full access to all features for 14 days, completely free. No credit card required. At the end of your trial, you can choose to subscribe or your account will be downgraded to our free tier with limited features.',
  },
  {
    question: 'Can I change my plan later?',
    answer:
      'Absolutely! You can upgrade or downgrade your plan at any time. When upgrading, you\'ll be charged the prorated difference. When downgrading, the remaining credit will be applied to your next billing cycle.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, and bank transfers for Enterprise plans. All payments are securely processed through Stripe.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Security is our top priority. We use bank-level 256-bit SSL encryption, regular security audits, and are SOC 2 Type II certified. Your data is backed up daily and stored in geographically distributed data centers.',
  },
  {
    question: 'Can I import data from other tools?',
    answer:
      'Yes! We offer seamless imports from popular tools like Trello, Asana, Jira, Monday.com, and more. Our migration wizard guides you through the process, and our support team is available to assist with larger migrations.',
  },
  {
    question: 'Do you offer discounts for non-profits or education?',
    answer:
      'Yes, we offer 50% off for verified non-profit organizations and educational institutions. Contact our sales team with proof of your organization\'s status to apply for the discount.',
  },
];

// ============================================================================
// КОМПОНЕНТ FAQ
// ============================================================================

/**
 * Компонент секции FAQ
 * Управляет состоянием открытого вопроса
 */
const FAQ = () => {
  /**
   * openIndex - индекс текущего открытого вопроса
   * null означает что все вопросы закрыты
   */
  const [openIndex, setOpenIndex] = useState(null);

  /**
   * Функция переключения вопроса
   *
   * @param {number} index - индекс вопроса
   *
   * Логика:
   * - Если кликнули на уже открытый вопрос - закрываем (null)
   * - Если кликнули на закрытый - открываем его
   */
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    /**
     * SECTION - контейнер секции
     * id="faq": якорь для навигации
     * max-w-4xl: уменьшенная ширина для FAQ (легче читать)
     */
    <section id="faq" className="py-20 lg:py-32 bg-white dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================================================================ */}
        {/* ЗАГОЛОВОК СЕКЦИИ */}
        {/* ================================================================ */}

        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          {/* Бейдж с иконкой */}
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4 mr-2" />
            FAQ
          </div>

          {/* Заголовок */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Frequently asked{' '}
            <span className="gradient-text">questions</span>
          </h2>

          {/* Подзаголовок */}
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Everything you need to know about TaskFlow. Can't find the answer
            you're looking for? Contact our support team.
          </p>
        </div>

        {/* ================================================================ */}
        {/* АККОРДЕОН */}
        {/* ================================================================ */}

        {/* space-y-4: вертикальные отступы между вопросами */}
        <div className="space-y-4">

          {faqs.map((faq, index) => (
            /**
             * ЭЛЕМЕНТ АККОРДЕОНА
             *
             * hover:shadow-md: легкая тень при наведении
             * overflow-hidden: скрываем контент выходящий за границы
             */
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:shadow-md"
            >

              {/*
                КНОПКА ВОПРОСА
                Клик переключает открытие/закрытие ответа
              */}
              <button
                onClick={() => toggleFAQ(index)}  // Вызываем функцию с индексом
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 rounded-2xl"
              >
                {/* Текст вопроса */}
                <span className="text-lg font-semibold text-gray-900 dark:text-white pr-8">
                  {faq.question}
                </span>

                {/*
                  Иконка стрелки
                  rotate-180: поворот на 180° когда вопрос открыт
                */}
                <ChevronDown
                  className={`
                    w-5 h-5
                    text-indigo-600 dark:text-indigo-400
                    flex-shrink-0              /* Не сжимается при нехватке места */
                    transition-transform duration-300
                    ${openIndex === index ? 'rotate-180' : ''}  /* Поворот если открыт */
                  `}
                />
              </button>

              {/*
                КОНТЕЙНЕР ОТВЕТА
                Анимация через max-height и opacity:
                - Открыт: max-h-96 (достаточно для текста), opacity-100
                - Закрыт: max-h-0, opacity-0
              */}
              <div
                className={`
                  overflow-hidden
                  transition-all duration-300
                  ${openIndex === index
                    ? 'max-h-96 opacity-100'  // Открыто
                    : 'max-h-0 opacity-0'      // Закрыто
                  }
                `}
              >
                {/* Текст ответа */}
                <div className="px-6 pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================================================================ */}
        {/* CTA БЛОК */}
        {/* ================================================================ */}

        {/*
          Градиентный блок для связи с поддержкой
          Призывает к действию если FAQ не помог
        */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-2xl p-8 lg:p-12">
            {/* Заголовок */}
            <h3 className="text-2xl font-bold text-white mb-4">
              Still have questions?
            </h3>

            {/* Подзаголовок */}
            <p className="text-white/80 mb-6 max-w-md mx-auto">
              Can't find the answer you're looking for? Our friendly team is here
              to help.
            </p>

            {/* Кнопка */}
            <button className="inline-flex items-center px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors duration-200">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Экспорт компонента
export default FAQ;
