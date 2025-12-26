/**
 * ============================================================================
 * HERO.JSX - ГЛАВНАЯ СЕКЦИЯ (ПЕРВЫЙ ЭКРАН)
 * ============================================================================
 *
 * Hero-секция - это первое что видит пользователь при заходе на сайт.
 * Также называется "above the fold" (над сгибом) - контент видимый без прокрутки.
 *
 * Цель Hero-секции:
 * 1. Привлечь внимание посетителя
 * 2. Объяснить что делает продукт за 5 секунд
 * 3. Подтолкнуть к действию (CTA - Call To Action)
 *
 * Элементы этой секции:
 * - Градиентный фон с анимированными фигурами
 * - Бейдж "Now with AI-powered insights"
 * - Главный заголовок "Manage Projects Like a Pro"
 * - Подзаголовок с описанием
 * - Две CTA-кнопки (Start Free Trial, Watch Demo)
 * - Индикаторы доверия (Free trial, No credit card, Cancel anytime)
 * - Превью дашборда (mockup интерфейса)
 * - Плавающие элементы с анимацией
 *
 * Props:
 * @param {function} onAuthClick - функция для открытия модального окна авторизации
 *
 * ============================================================================
 */

// ============================================================================
// ИМПОРТЫ
// ============================================================================

// Импорт иконок из lucide-react
import {
  Play,          // Иконка воспроизведения (для кнопки Watch Demo)
  ArrowRight,    // Стрелка вправо (для кнопки Start Free Trial)
  CheckCircle2   // Галочка в круге (для индикаторов доверия)
} from 'lucide-react';

// ============================================================================
// КОМПОНЕНТ HERO
// ============================================================================

/**
 * Компонент Hero-секции
 *
 * @param {Object} props - входные параметры
 * @param {function} props.onAuthClick - функция открытия модалки авторизации
 */
const Hero = ({ onAuthClick }) => {
  return (
    /**
     * SECTION - контейнер всей Hero-секции
     *
     * relative: position: relative (для позиционирования дочерних элементов)
     * min-h-screen: минимальная высота = 100vh (весь экран)
     * flex items-center justify-center: центрирование контента
     * overflow-hidden: скрываем элементы выходящие за границы
     */
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ================================================================== */}
      {/* ФОНОВЫЙ ГРАДИЕНТ И ДЕКОРАТИВНЫЕ ЭЛЕМЕНТЫ */}
      {/* ================================================================== */}

      {/*
        Контейнер фона
        absolute inset-0: растягиваем на всю секцию
        bg-gradient-to-br: градиент от top-left к bottom-right
        from-indigo-600 via-purple-600 to-pink-500: цвета градиента
      */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">

        {/*
          АНИМИРОВАННЫЕ ФИГУРЫ
          Создают эффект "живого" фона

          Первый круг - верхний левый
          w-72 h-72: размер 288x288px
          bg-white/10: белый с 10% прозрачностью
          rounded-full: круг
          blur-3xl: сильное размытие
          animate-float: кастомная анимация из index.css
        */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float" />

        {/*
          Второй круг - нижний правый
          animate-float-delayed: та же анимация но с задержкой 2 секунды
        */}
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-float-delayed" />

        {/*
          Третий круг - большой по центру
          -translate-x-1/2 -translate-y-1/2: центрирование относительно left/top 50%
          animate-pulse-slow: медленная пульсация
        */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-400/10 rounded-full blur-3xl animate-pulse-slow" />

        {/*
          СЕТКА (Grid Pattern)
          Создает легкую текстуру поверх градиента
          SVG паттерн закодирован в data URL
          opacity-10: почти невидимый
        */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* ================================================================== */}
      {/* ОСНОВНОЙ КОНТЕНТ */}
      {/* ================================================================== */}

      {/*
        Контейнер контента
        relative z-10: поверх фона (z-10 > z-auto фона)
        max-w-7xl: максимальная ширина 1280px
        mx-auto: центрирование по горизонтали
        px-4 sm:px-6 lg:px-8: адаптивные отступы по бокам
        py-32 lg:py-40: вертикальные отступы
      */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">

        {/* Контейнер для центрирования текста */}
        <div className="text-center">

          {/* ============================================================== */}
          {/* БЕЙДЖ (маленькая метка сверху) */}
          {/* ============================================================== */}

          {/*
            inline-flex: инлайновый флекс (ширина по контенту)
            bg-white/10: полупрозрачный белый
            backdrop-blur-sm: легкое размытие фона
            border border-white/20: полупрозрачная рамка
          */}
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-8 border border-white/20">
            {/*
              Зеленая точка с анимацией пульсации
              Создает ощущение "живого" статуса
            */}
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
            Now with AI-powered insights
          </div>

          {/* ============================================================== */}
          {/* ГЛАВНЫЙ ЗАГОЛОВОК */}
          {/* ============================================================== */}

          {/*
            Адаптивные размеры шрифта:
            text-4xl: базовый размер (2.25rem)
            sm:text-5xl: на 640px+ (3rem)
            md:text-6xl: на 768px+ (3.75rem)
            lg:text-7xl: на 1024px+ (4.5rem)

            font-extrabold: максимальная жирность (800)
            tracking-tight: уменьшенный межбуквенный интервал
          */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Manage Projects
            {/* block mt-2: перенос на новую строку с отступом */}
            <span className="block mt-2">Like a Pro</span>
          </h1>

          {/* ============================================================== */}
          {/* ПОДЗАГОЛОВОК */}
          {/* ============================================================== */}

          {/*
            max-w-2xl mx-auto: ограничиваем ширину для читабельности
            text-white/80: белый текст с 80% непрозрачностью
            leading-relaxed: увеличенный межстрочный интервал
          */}
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-white/80 mb-10 leading-relaxed">
            The all-in-one workspace for your team. Streamline workflows,
            boost productivity, and deliver projects on time, every time.
          </p>

          {/* ============================================================== */}
          {/* CTA КНОПКИ (Call To Action) */}
          {/* ============================================================== */}

          {/*
            flex-col sm:flex-row: вертикально на мобильных, горизонтально на планшетах+
            gap-4: отступ между кнопками
          */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">

            {/*
              КНОПКА "Start Free Trial" (первичная)
              Белый фон, индиго текст
              shadow-lg hover:shadow-xl: тень увеличивается при наведении
              hover:-translate-y-1: приподнимается на 4px при наведении
              group: позволяет стилизовать дочерние элементы при наведении
            */}
            <button
              onClick={() => onAuthClick('signup')}  // Открываем модалку регистрации
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-indigo-600 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 group"
            >
              Start Free Trial
              {/*
                Стрелка двигается вправо при наведении на кнопку
                group-hover:translate-x-1: сдвиг на 4px вправо
              */}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/*
              КНОПКА "Watch Demo" (вторичная)
              Прозрачный фон, белая рамка
              border-2 border-white/30: полупрозрачная рамка
              hover:bg-white/10: легкий белый фон при наведении
              backdrop-blur-sm: размытие фона
            */}
            <button className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-200 group">
              {/*
                Иконка Play увеличивается при наведении
                group-hover:scale-110: увеличение на 10%
              */}
              <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              Watch Demo
            </button>
          </div>

          {/* ============================================================== */}
          {/* ИНДИКАТОРЫ ДОВЕРИЯ (Trust Indicators) */}
          {/* ============================================================== */}

          {/*
            Три преимущества для снятия возражений:
            1. Free 14-day trial - можно попробовать бесплатно
            2. No credit card required - не нужна карта
            3. Cancel anytime - можно отменить в любой момент

            flex-wrap: перенос на новую строку если не помещается
          */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-white/70 text-sm">
            <div className="flex items-center">
              <CheckCircle2 className="w-5 h-5 mr-2 text-green-400" />
              Free 14-day trial
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-5 h-5 mr-2 text-green-400" />
              No credit card required
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-5 h-5 mr-2 text-green-400" />
              Cancel anytime
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* ПРЕВЬЮ ДАШБОРДА (Hero Illustration) */}
        {/* ================================================================ */}

        {/*
          mt-16 lg:mt-20: отступ сверху
          relative: для позиционирования плавающих элементов
        */}
        <div className="mt-16 lg:mt-20 relative">
          <div className="relative mx-auto max-w-5xl">

            {/*
              ОСНОВНАЯ КАРТОЧКА ДАШБОРДА
              bg-white/10 backdrop-blur-xl: стеклянный эффект
              shadow-2xl: большая тень
              border border-white/20: тонкая рамка
            */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl lg:rounded-3xl p-2 shadow-2xl border border-white/20">

              {/* Внутренний контейнер - имитация окна приложения */}
              <div className="bg-gray-900/80 rounded-xl lg:rounded-2xl overflow-hidden">

                {/*
                  ЗАГОЛОВОК ОКНА (Browser Chrome)
                  Имитация панели браузера с кнопками закрытия
                */}
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-800/50 border-b border-gray-700/50">
                  {/* Три кнопки окна (красная, желтая, зеленая) */}
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  {/* Адресная строка */}
                  <div className="flex-1 text-center">
                    <div className="inline-flex items-center px-4 py-1 bg-gray-700/50 rounded-lg text-gray-400 text-sm">
                      app.taskflow.io
                    </div>
                  </div>
                </div>

                {/*
                  СОДЕРЖИМОЕ ДАШБОРДА
                  Схематичное изображение интерфейса
                */}
                <div className="p-6 lg:p-8">
                  {/* 12-колоночная сетка */}
                  <div className="grid grid-cols-12 gap-4">

                    {/*
                      БОКОВАЯ ПАНЕЛЬ
                      col-span-3: занимает 3 колонки из 12
                      hidden lg:block: скрыто на мобильных
                    */}
                    <div className="col-span-3 hidden lg:block space-y-3">
                      <div className="h-8 bg-indigo-500/30 rounded-lg" />
                      <div className="h-6 bg-gray-700/50 rounded-lg w-4/5" />
                      <div className="h-6 bg-gray-700/50 rounded-lg w-3/5" />
                      <div className="h-6 bg-gray-700/50 rounded-lg w-4/5" />
                      <div className="h-6 bg-gray-700/50 rounded-lg w-2/5" />
                    </div>

                    {/*
                      ОСНОВНОЙ КОНТЕНТ
                      col-span-12 lg:col-span-9: вся ширина на мобильных, 9/12 на десктопе
                    */}
                    <div className="col-span-12 lg:col-span-9 space-y-4">

                      {/* Ряд со статистикой */}
                      <div className="grid grid-cols-4 gap-3">
                        {/*
                          .map() для генерации карточек статистики
                          Каждая карточка показывает метрику
                        */}
                        {[
                          { label: 'Tasks', value: '248', color: 'indigo' },
                          { label: 'Progress', value: '73%', color: 'purple' },
                          { label: 'Team', value: '12', color: 'pink' },
                          { label: 'Hours', value: '156', color: 'green' },
                        ].map((stat, i) => (
                          <div key={i} className="bg-gray-800/50 rounded-xl p-3 lg:p-4">
                            {/*
                              Динамический класс цвета
                              template literal: `text-${stat.color}-400`
                            */}
                            <div className={`text-lg lg:text-2xl font-bold text-${stat.color}-400`}>
                              {stat.value}
                            </div>
                            <div className="text-xs lg:text-sm text-gray-500">{stat.label}</div>
                          </div>
                        ))}
                      </div>

                      {/* Карточки задач */}
                      <div className="grid grid-cols-3 gap-3">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="bg-gray-800/50 rounded-xl p-4 space-y-3">
                            {/* Placeholder для заголовка */}
                            <div className="h-3 bg-gray-700/50 rounded w-4/5" />
                            {/* Placeholder для описания */}
                            <div className="h-3 bg-gray-700/50 rounded w-3/5" />
                            {/* Аватары членов команды */}
                            <div className="flex gap-2 mt-4">
                              <div className="w-6 h-6 rounded-full bg-indigo-500/50" />
                              {/* -ml-2: отрицательный отступ для наложения */}
                              <div className="w-6 h-6 rounded-full bg-purple-500/50 -ml-2" />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/*
                        ГРАФИК
                        Столбчатая диаграмма из div-ов
                      */}
                      <div className="bg-gray-800/50 rounded-xl p-4 h-32 flex items-end gap-2">
                        {/*
                          Массив высот для столбцов графика
                          Каждое значение - процент высоты
                        */}
                        {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t opacity-70"
                            style={{ height: `${h}%` }}  // Инлайновый стиль для динамической высоты
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================ */}
            {/* ПЛАВАЮЩИЕ ЭЛЕМЕНТЫ (Floating Elements) */}
            {/* ============================================================ */}

            {/*
              Карточка "Task Completed" - справа сверху
              hidden lg:block: только на десктопе
              animate-float: плавающая анимация
            */}
            <div className="absolute -top-6 -right-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 hidden lg:block animate-float">
              <div className="flex items-center gap-3">
                {/* Иконка успеха */}
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">Task Completed</div>
                  <div className="text-xs text-gray-500">Design review done</div>
                </div>
              </div>
            </div>

            {/*
              Карточка "Команда онлайн" - слева снизу
              animate-float-delayed: та же анимация с задержкой
            */}
            <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 hidden lg:block animate-float-delayed">
              <div className="flex items-center gap-3">
                {/*
                  Стек аватаров
                  -space-x-2: отрицательный горизонтальный отступ для наложения
                */}
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-500 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-purple-500 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-pink-500 border-2 border-white" />
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">+5 online</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* ВОЛНА ВНИЗУ (Transition к следующей секции) */}
      {/* ==================================================================== */}

      {/*
        SVG волна для плавного перехода к следующей секции
        absolute bottom-0: прибиваем к низу секции
      */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"  // Растягиваем на всю ширину
        >
          {/*
            Path с кривой Безье
            fill-gray-50 dark:fill-gray-900: цвет совпадает с фоном следующей секции
          */}
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            className="fill-gray-50 dark:fill-gray-900"
          />
        </svg>
      </div>
    </section>
  );
};

// Экспорт компонента
export default Hero;
