/**
 * ============================================================================
 * HEADER.JSX - КОМПОНЕНТ ШАПКИ САЙТА
 * ============================================================================
 *
 * Фиксированная навигационная панель в верхней части страницы.
 *
 * Функциональность:
 * 1. Логотип с названием компании
 * 2. Навигационные ссылки (Features, Pricing, Testimonials, FAQ)
 * 3. Кнопка переключения темной/светлой темы
 * 4. Кнопки входа и регистрации
 * 5. Мобильное меню (гамбургер)
 * 6. Изменение внешнего вида при прокрутке страницы
 *
 * Props (входные параметры):
 * @param {boolean} darkMode - текущее состояние темы (true = темная)
 * @param {function} setDarkMode - функция для изменения темы
 * @param {function} onAuthClick - функция для открытия модального окна авторизации
 *
 * ============================================================================
 */

// ============================================================================
// ИМПОРТЫ
// ============================================================================

import { useState, useEffect } from 'react';

// Импорт иконок из библиотеки lucide-react
// Lucide - это набор красивых SVG иконок
import {
  Menu,   // Иконка гамбургер-меню (три горизонтальные линии)
  X,      // Иконка крестика для закрытия
  Moon,   // Иконка луны (для светлой темы)
  Sun,    // Иконка солнца (для темной темы)
  Zap     // Иконка молнии (для логотипа)
} from 'lucide-react';

// ============================================================================
// КОМПОНЕНТ HEADER
// ============================================================================

/**
 * Компонент Header
 *
 * Деструктуризация props - извлекаем нужные свойства из объекта параметров
 * { darkMode, setDarkMode, onAuthClick } = props
 */
const Header = ({ darkMode, setDarkMode, onAuthClick }) => {

  // ==========================================================================
  // СОСТОЯНИЕ
  // ==========================================================================

  /**
   * isOpen - состояние мобильного меню
   * true = меню открыто, false = закрыто
   * Используется только на мобильных устройствах (md:hidden)
   */
  const [isOpen, setIsOpen] = useState(false);

  /**
   * scrolled - прокрутил ли пользователь страницу
   * true = страница прокручена более чем на 20px
   * Используется для изменения стилей хедера при прокрутке
   */
  const [scrolled, setScrolled] = useState(false);

  // ==========================================================================
  // ЭФФЕКТЫ
  // ==========================================================================

  /**
   * useEffect для отслеживания прокрутки страницы
   *
   * Пустой массив зависимостей [] означает:
   * - эффект выполнится один раз при монтировании компонента
   * - return функция выполнится при размонтировании (очистка)
   */
  useEffect(() => {
    /**
     * Обработчик события прокрутки
     * window.scrollY - текущая позиция прокрутки в пикселях от верха
     */
    const handleScroll = () => {
      // Если прокрутили больше 20px - устанавливаем scrolled в true
      setScrolled(window.scrollY > 20);
    };

    // Добавляем слушатель события scroll на window
    window.addEventListener('scroll', handleScroll);

    // Функция очистки - вызывается когда компонент удаляется из DOM
    // Важно удалять слушатели чтобы избежать утечек памяти
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Пустой массив - эффект выполняется только при монтировании

  // ==========================================================================
  // ДАННЫЕ
  // ==========================================================================

  /**
   * Массив объектов для навигационных ссылок
   * Используется для генерации ссылок через .map()
   */
  const navLinks = [
    { name: 'Features', href: '#features' },           // Ссылка на секцию функций
    { name: 'Pricing', href: '#pricing' },             // Ссылка на тарифы
    { name: 'Testimonials', href: '#testimonials' },   // Ссылка на отзывы
    { name: 'FAQ', href: '#faq' },                     // Ссылка на FAQ
  ];

  // ==========================================================================
  // JSX РАЗМЕТКА
  // ==========================================================================

  return (
    /**
     * HEADER - главный контейнер шапки
     *
     * Tailwind классы:
     * - fixed: position: fixed (фиксированное позиционирование)
     * - top-0 left-0 right-0: прибиваем к верху на всю ширину
     * - z-50: z-index: 50 (поверх остального контента)
     * - transition-all: анимируем все свойства
     * - duration-300: длительность 300мс
     *
     * Условные классы (зависят от scrolled):
     * - Если прокручено: белый/темный фон с размытием и тенью
     * - Если нет: прозрачный фон
     */
    <header
      className={`
        fixed top-0 left-0 right-0           /* Фиксируем вверху на всю ширину */
        z-50                                  /* Поверх остального контента */
        transition-all duration-300           /* Плавные переходы */
        ${scrolled
          ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-lg'  /* При прокрутке: полупрозрачный фон с размытием */
          : 'bg-transparent'                                               /* Без прокрутки: прозрачный */
        }
      `}
    >
      {/*
        NAV - контейнер навигации
        max-w-7xl: максимальная ширина 1280px
        mx-auto: центрирование по горизонтали
        px-4 sm:px-6 lg:px-8: отступы по бокам (адаптивные)
      */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/*
          Flex-контейнер для элементов навигации
          h-16 lg:h-20: высота 64px на мобильных, 80px на десктопе
        */}
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* ================================================================ */}
          {/* ЛОГОТИП */}
          {/* ================================================================ */}

          <a href="#" className="flex items-center space-x-2 group">
            {/*
              Иконка логотипа
              group-hover:rotate-12: поворот на 12 градусов при наведении на родителя
              Условные стили зависят от scrolled
            */}
            <div className={`
              w-10 h-10                        /* Размер 40x40 пикселей */
              rounded-xl                       /* Скругленные углы */
              flex items-center justify-center /* Центрирование иконки */
              transform                        /* Включаем трансформации */
              group-hover:rotate-12            /* Поворот при наведении на ссылку */
              transition-all duration-300      /* Плавный переход */
              ${scrolled
                ? 'bg-gradient-to-br from-indigo-600 to-purple-600'  /* Градиент при прокрутке */
                : 'bg-white/20 backdrop-blur-sm'                      /* Полупрозрачный без прокрутки */
              }
            `}>
              <Zap className="w-6 h-6 text-white" /> {/* Иконка молнии */}
            </div>

            {/*
              Название компании
              Цвет зависит от scrolled:
              - При прокрутке: темный текст (светлая тема) / белый (темная)
              - Без прокрутки: белый текст (на градиенте)
            */}
            <span className={`
              text-xl font-bold               /* Размер и жирность */
              transition-colors duration-300  /* Плавный переход цвета */
              ${scrolled
                ? 'text-gray-900 dark:text-white'  /* При прокрутке */
                : 'text-white'                     /* На градиенте hero */
              }
            `}>
              TaskFlow
            </span>
          </a>

          {/* ================================================================ */}
          {/* ДЕСКТОПНАЯ НАВИГАЦИЯ */}
          {/* ================================================================ */}

          {/*
            hidden md:flex - скрыто на мобильных, флекс на md+ (768px+)
            space-x-8 - горизонтальный отступ между элементами
          */}
          <div className="hidden md:flex items-center space-x-8">
            {/*
              .map() - перебираем массив navLinks и создаем ссылки
              key={link.name} - уникальный ключ для React (обязателен в списках)
            */}
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`
                  font-medium                   /* Средняя жирность */
                  transition-colors duration-200 /* Плавная смена цвета */
                  ${scrolled
                    ? 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400'
                    : 'text-white/90 hover:text-white'  /* На градиенте */
                  }
                `}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* ================================================================ */}
          {/* ПРАВАЯ ЧАСТЬ (кнопки) */}
          {/* ================================================================ */}

          <div className="hidden md:flex items-center space-x-4">

            {/* КНОПКА ПЕРЕКЛЮЧЕНИЯ ТЕМЫ */}
            <button
              onClick={() => setDarkMode(!darkMode)}  /* Инвертируем значение */
              className={`
                p-2 rounded-xl                   /* Отступы и скругление */
                transition-colors duration-200
                ${scrolled
                  ? 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
                  : 'bg-white/20 hover:bg-white/30'  /* Полупрозрачная на градиенте */
                }
              `}
              aria-label="Toggle dark mode"  /* Для screen readers */
            >
              {/* Условный рендеринг: показываем Sun если темная тема, Moon если светлая */}
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className={`w-5 h-5 ${scrolled ? 'text-gray-600' : 'text-white'}`} />
              )}
            </button>

            {/* КНОПКА ВХОДА */}
            <button
              onClick={() => onAuthClick('signin')}  /* Открываем модалку в режиме входа */
              className={`
                font-medium
                transition-colors duration-200
                ${scrolled
                  ? 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400'
                  : 'text-white/90 hover:text-white'
                }
              `}
            >
              Sign In
            </button>

            {/* КНОПКА РЕГИСТРАЦИИ */}
            <button
              onClick={() => onAuthClick('signup')}  /* Открываем модалку в режиме регистрации */
              className="btn-primary"  /* Кастомный класс из index.css */
            >
              Start Free Trial
            </button>
          </div>

          {/* ================================================================ */}
          {/* МОБИЛЬНОЕ МЕНЮ (кнопки) */}
          {/* ================================================================ */}

          {/*
            Показывается только на мобильных (md:hidden)
            На десктопе скрыто
          */}
          <div className="flex items-center space-x-4 md:hidden">

            {/* Кнопка темы (мобильная) */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`
                p-2 rounded-xl transition-colors duration-200
                ${scrolled
                  ? 'bg-gray-100 dark:bg-gray-800'
                  : 'bg-white/20'
                }
              `}
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className={`w-5 h-5 ${scrolled ? 'text-gray-600' : 'text-white'}`} />
              )}
            </button>

            {/* Кнопка гамбургер-меню */}
            <button
              onClick={() => setIsOpen(!isOpen)}  /* Переключаем состояние меню */
              className={`
                p-2 rounded-xl transition-colors duration-200
                ${scrolled
                  ? 'bg-gray-100 dark:bg-gray-800'
                  : 'bg-white/20'
                }
              `}
              aria-label="Toggle menu"
            >
              {/* X если открыто, Menu если закрыто */}
              {isOpen ? (
                <X className={`w-6 h-6 ${scrolled ? 'text-gray-600 dark:text-gray-300' : 'text-white'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${scrolled ? 'text-gray-600 dark:text-gray-300' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>

        {/* ================================================================== */}
        {/* ВЫПАДАЮЩЕЕ МОБИЛЬНОЕ МЕНЮ */}
        {/* ================================================================== */}

        {/*
          Анимация через max-height:
          - isOpen=true: max-h-96 (384px) - меню видно
          - isOpen=false: max-h-0 - меню скрыто
          overflow-hidden скрывает контент выходящий за границы
        */}
        <div
          className={`
            md:hidden                         /* Только на мобильных */
            transition-all duration-300       /* Плавная анимация */
            overflow-hidden                   /* Скрываем переполнение */
            ${isOpen ? 'max-h-96' : 'max-h-0'} /* Управляем высотой */
          `}
        >
          {/*
            Контейнер с ссылками
            Разные стили в зависимости от scrolled
          */}
          <div className={`
            flex flex-col space-y-4           /* Вертикальный стек с отступами */
            py-4 px-4 mt-2 rounded-xl          /* Отступы и скругление */
            ${scrolled
              ? 'bg-gray-50 dark:bg-gray-800'             /* Серый фон при прокрутке */
              : 'bg-white/10 backdrop-blur-lg'            /* Стеклянный эффект на градиенте */
            }
          `}>

            {/* Навигационные ссылки */}
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}  /* Закрываем меню при клике */
                className={`
                  font-medium transition-colors duration-200
                  ${scrolled
                    ? 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400'
                    : 'text-white/90 hover:text-white'
                  }
                `}
              >
                {link.name}
              </a>
            ))}

            {/* Разделительная линия */}
            <hr className={`${scrolled ? 'border-gray-200 dark:border-gray-700' : 'border-white/20'}`} />

            {/* Кнопка входа */}
            <button
              onClick={() => {
                setIsOpen(false);        // Закрываем мобильное меню
                onAuthClick('signin');   // Открываем модалку
              }}
              className={`
                font-medium text-left transition-colors duration-200
                ${scrolled
                  ? 'text-gray-600 dark:text-gray-300'
                  : 'text-white/90'
                }
              `}
            >
              Sign In
            </button>

            {/* Кнопка регистрации */}
            <button
              onClick={() => {
                setIsOpen(false);
                onAuthClick('signup');
              }}
              className="btn-primary text-center"
            >
              Start Free Trial
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

// Экспорт компонента
export default Header;
