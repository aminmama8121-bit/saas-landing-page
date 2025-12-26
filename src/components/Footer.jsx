/**
 * ============================================================================
 * FOOTER.JSX - ПОДВАЛ САЙТА
 * ============================================================================
 *
 * Нижняя часть страницы с дополнительной информацией:
 * - Логотип и описание компании
 * - Ссылки на разделы (Product, Company, Resources, Legal)
 * - Социальные сети
 * - Копирайт
 * - Индикатор статуса системы
 *
 * Footer важен для SEO и удобства пользователей.
 *
 * ============================================================================
 */

// ============================================================================
// ИМПОРТЫ
// ============================================================================

import {
  Zap,       // Логотип (молния)
  Twitter,   // Иконка Twitter
  Github,    // Иконка GitHub
  Linkedin,  // Иконка LinkedIn
  Youtube    // Иконка YouTube
} from 'lucide-react';

// ============================================================================
// ДАННЫЕ ССЫЛОК
// ============================================================================

/**
 * Объект со ссылками для каждой колонки
 * Ключ = заголовок колонки
 * Значение = массив ссылок
 */
const footerLinks = {
  Product: [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Integrations', href: '#' },
    { name: 'Changelog', href: '#' },
    { name: 'Roadmap', href: '#' },
  ],
  Company: [
    { name: 'About Us', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Press Kit', href: '#' },
    { name: 'Contact', href: '#' },
  ],
  Resources: [
    { name: 'Documentation', href: '#' },
    { name: 'Help Center', href: '#' },
    { name: 'API Reference', href: '#' },
    { name: 'Community', href: '#' },
    { name: 'Templates', href: '#' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
    { name: 'GDPR', href: '#' },
    { name: 'Security', href: '#' },
  ],
};

/**
 * Массив социальных сетей
 * Каждый элемент содержит:
 * - name: название (для aria-label)
 * - icon: компонент иконки
 * - href: ссылка на профиль
 */
const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'GitHub', icon: Github, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' },
];

// ============================================================================
// КОМПОНЕНТ FOOTER
// ============================================================================

/**
 * Компонент Footer
 * Не принимает props
 */
const Footer = () => {
  return (
    /**
     * FOOTER - семантический тег подвала
     * Темный фон для контраста с основным контентом
     */
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400">

      {/* ================================================================== */}
      {/* ОСНОВНОЙ КОНТЕНТ FOOTER */}
      {/* ================================================================== */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">

        {/*
          Сетка: 6 колонок на десктопе
          - Первые 2 колонки: логотип и описание
          - Остальные 4: ссылки (Product, Company, Resources, Legal)
        */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">

          {/* ============================================================ */}
          {/* КОЛОНКА С БРЕНДОМ (занимает 2 колонки) */}
          {/* ============================================================ */}

          <div className="col-span-2">

            {/* Логотип */}
            <a href="#" className="flex items-center space-x-2 group mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">TaskFlow</span>
            </a>

            {/* Описание компании */}
            <p className="text-gray-400 mb-6 leading-relaxed max-w-sm">
              The all-in-one project management solution that helps teams
              collaborate, track progress, and deliver amazing results.
            </p>

            {/* Социальные сети */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                // Получаем компонент иконки
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                    aria-label={social.name}  // Для screen readers
                  >
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* ============================================================ */}
          {/* КОЛОНКИ СО ССЫЛКАМИ */}
          {/* ============================================================ */}

          {/*
            Object.entries() преобразует объект в массив пар [ключ, значение]
            Например: [['Product', [...]], ['Company', [...]], ...]
          */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>

              {/* Заголовок колонки */}
              <h3 className="text-white font-semibold mb-4">{category}</h3>

              {/* Список ссылок */}
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================== */}
      {/* НИЖНЯЯ ПОЛОСА (копирайт и статус) */}
      {/* ================================================================== */}

      {/* Разделительная линия */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

          {/*
            Flex-контейнер:
            - На мобильных: вертикально (flex-col)
            - На десктопе: горизонтально (md:flex-row)
          */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            {/* Копирайт */}
            <p className="text-sm text-gray-500">
              {/*
                new Date().getFullYear() - текущий год
                Автоматически обновляется каждый год
              */}
              &copy; {new Date().getFullYear()} TaskFlow, Inc. All rights reserved.
            </p>

            {/* Индикатор статуса системы */}
            <div className="flex items-center space-x-2">
              {/* Зеленая точка с анимацией */}
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-gray-500">All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Экспорт компонента
export default Footer;
