// =========================================================================
// ДАННЫЕ ПАПОК И ИСТОЧНИКОВ (все ссылки активны — можно дополнять своими!)
// =========================================================================
const FOLDERS_DATA = [
  {
    id: 'python',
    name: 'PYTHON',
    meta: 'v3.x • Универсальный',
    category: 'backend',
    icon: 'python',
    sections: [
      {
        title: 'УЧЕБНИКИ',
        type: 'book',
        links: [
          { id: 'py-1', title: 'A Byte of Python (на русском)', note: 'Классика для старта', format: 'Книга', url: 'https://wombat.org.ua/AByteOfPython/' },
          { id: 'py-2', title: 'Automate the Boring Stuff with Python', note: 'Автоматизация рутины', format: 'Книга', url: 'https://automatetheboringstuff.com/' }
        ]
      },
      {
        title: 'КОНСПЕКТЫ',
        type: 'scroll',
        links: [
          { id: 'py-3', title: 'Python Cheatsheet', note: 'Синтаксис и структуры данных', format: 'Шпаргалка', url: 'https://www.pythoncheatsheet.org/' },
          { id: 'py-4', title: 'Learn X in Y minutes — Python', note: 'Быстрый конспект по языку', format: 'Заметки', url: 'https://learnxinyminutes.com/python/' }
        ]
      },
      {
        title: 'ДОКУМЕНТАЦИЯ',
        type: 'shield',
        links: [
          { id: 'py-5', title: 'Официальная документация Python', note: 'docs.python.org', format: 'Docs', url: 'https://docs.python.org/3/' },
          { id: 'py-6', title: 'Сборник стандартов PEP', note: 'Стиль и предложения развития', format: 'PEP', url: 'https://peps.python.org/' }
        ]
      }
    ]
  },
  {
    id: 'javascript',
    name: 'JAVASCRIPT',
    meta: 'ES2024 • Фронтенд и Node',
    category: 'web',
    icon: 'js',
    sections: [
      {
        title: 'УЧЕБНИКИ',
        type: 'book',
        links: [
          { id: 'js-1', title: 'Современный учебник JavaScript', note: 'Лучший русскоязычный ресурс', format: 'Учебник', url: 'https://learn.javascript.ru/' },
          { id: 'js-2', title: 'Eloquent JavaScript', note: 'Выразительный JavaScript', format: 'Книга', url: 'https://eloquentjavascript.net/' }
        ]
      },
      {
        title: 'КОНСПЕКТЫ',
        type: 'scroll',
        links: [
          { id: 'js-3', title: 'Learn X in Y minutes — JavaScript', note: 'Конспект основ синтаксиса', format: 'Заметки', url: 'https://learnxinyminutes.com/javascript/' },
          { id: 'js-4', title: '30 Seconds of Code', note: 'Короткие сниппеты и заметки', format: 'Сниппеты', url: 'https://www.30secondsofcode.org/js/p/1/' }
        ]
      },
      {
        title: 'ДОКУМЕНТАЦИЯ',
        type: 'shield',
        links: [
          { id: 'js-5', title: 'MDN Web Docs — JavaScript', note: 'Главный справочник веб-API', format: 'Docs', url: 'https://developer.mozilla.org/ru/docs/Web/JavaScript' },
          { id: 'js-6', title: 'Документация Node.js', note: 'Серверный JavaScript', format: 'Docs', url: 'https://nodejs.org/docs/latest/api/' }
        ]
      }
    ]
  },
  {
    id: 'typescript',
    name: 'TYPESCRIPT',
    meta: 'TS 5.x • Строгий веб',
    category: 'web',
    icon: 'ts',
    sections: [
      {
        title: 'УЧЕБНИКИ',
        type: 'book',
        links: [
          { id: 'ts-1', title: 'The TypeScript Handbook', note: 'Официальный учебник', format: 'Книга', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
          { id: 'ts-2', title: 'TypeScript Deep Dive', note: 'Глубокое погружение в язык', format: 'Книга', url: 'https://basarat.gitbook.io/typescript/' }
        ]
      },
      {
        title: 'КОНСПЕКТЫ',
        type: 'scroll',
        links: [
          { id: 'ts-3', title: 'TypeScript Cheat Sheets', note: 'Официальные шпаргалки', format: 'Шпаргалка', url: 'https://www.typescriptlang.org/cheatsheets/' },
          { id: 'ts-4', title: 'Type Challenges', note: 'Задачи на прокачку типизации', format: 'Практика', url: 'https://github.com/type-challenges/type-challenges' }
        ]
      },
      {
        title: 'ДОКУМЕНТАЦИЯ',
        type: 'shield',
        links: [
          { id: 'ts-5', title: 'Официальная документация TypeScript', note: 'typescriptlang.org', format: 'Docs', url: 'https://www.typescriptlang.org/docs/' }
        ]
      }
    ]
  },
  {
    id: 'htmlcss',
    name: 'HTML И CSS',
    meta: 'HTML5 • CSS3 • Вёрстка',
    category: 'web',
    icon: 'htmlcss',
    sections: [
      {
        title: 'УЧЕБНИКИ',
        type: 'book',
        links: [
          { id: 'hc-1', title: 'Дока (doka.guide)', note: 'Живой русскоязычный справочник', format: 'Учебник', url: 'https://doka.guide/' },
          { id: 'hc-2', title: 'Web.dev от Google', note: 'Современная веб-разработка', format: 'Курсы', url: 'https://web.dev/learn' }
        ]
      },
      {
        title: 'КОНСПЕКТЫ',
        type: 'scroll',
        links: [
          { id: 'hc-3', title: 'Шпаргалка по Flexbox', note: 'Визуальный гайд CSS-Tricks', format: 'Шпаргалка', url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/' },
          { id: 'hc-4', title: 'Шпаргалка по CSS Grid', note: 'Визуальный гайд CSS-Tricks', format: 'Шпаргалка', url: 'https://css-tricks.com/snippets/css/complete-guide-grid/' }
        ]
      },
      {
        title: 'ДОКУМЕНТАЦИЯ',
        type: 'shield',
        links: [
          { id: 'hc-5', title: 'MDN Web Docs — HTML', note: 'Справочник тегов и атрибутов', format: 'Docs', url: 'https://developer.mozilla.org/ru/docs/Web/HTML' },
          { id: 'hc-6', title: 'MDN Web Docs — CSS', note: 'Справочник свойств и селекторов', format: 'Docs', url: 'https://developer.mozilla.org/ru/docs/Web/CSS' }
        ]
      }
    ]
  },
  {
    id: 'java',
    name: 'JAVA',
    meta: 'Java 21+ • Enterprise',
    category: 'backend',
    icon: 'java',
    sections: [
      {
        title: 'УЧЕБНИКИ',
        type: 'book',
        links: [
          { id: 'jv-1', title: 'Метанит — Руководство по Java', note: 'Структурированный учебник на русском', format: 'Учебник', url: 'https://metanit.com/java/tutorial/' },
          { id: 'jv-2', title: 'JavaRush', note: 'Интерактивная практика и задачи', format: 'Практика', url: 'https://javarush.com/' }
        ]
      },
      {
        title: 'КОНСПЕКТЫ',
        type: 'scroll',
        links: [
          { id: 'jv-3', title: 'Learn X in Y minutes — Java', note: 'Краткий обзор синтаксиса', format: 'Заметки', url: 'https://learnxinyminutes.com/java/' },
          { id: 'jv-4', title: 'Baeldung', note: 'Главная база гайдов по Java и Spring', format: 'Гайды', url: 'https://www.baeldung.com/' }
        ]
      },
      {
        title: 'ДОКУМЕНТАЦИЯ',
        type: 'shield',
        links: [
          { id: 'jv-5', title: 'Портал Dev.java', note: 'Официальные руководства', format: 'Docs', url: 'https://dev.java/' },
          { id: 'jv-6', title: 'Документация Oracle Java SE', note: 'Официальный справочник API', format: 'Docs', url: 'https://docs.oracle.com/en/java/javase/' }
        ]
      }
    ]
  },
  {
    id: 'csharp',
    name: 'C#',
    meta: '.NET 8/9 • Бэкенд и Игры',
    category: 'backend',
    icon: 'csharp',
    sections: [
      {
        title: 'УЧЕБНИКИ',
        type: 'book',
        links: [
          { id: 'cs-1', title: 'Метанит — Руководство по C#', note: 'Подробный учебник на русском', format: 'Учебник', url: 'https://metanit.com/sharp/tutorial/' },
          { id: 'cs-2', title: 'Microsoft Learn — Обзор C#', note: 'Официальный интерактивный курс', format: 'Курс', url: 'https://learn.microsoft.com/ru-ru/dotnet/csharp/tour-of-csharp/' }
        ]
      },
      {
        title: 'КОНСПЕКТЫ',
        type: 'scroll',
        links: [
          { id: 'cs-3', title: 'Learn X in Y minutes — C#', note: 'Быстрая шпаргалка по синтаксису', format: 'Заметки', url: 'https://learnxinyminutes.com/csharp/' }
        ]
      },
      {
        title: 'ДОКУМЕНТАЦИЯ',
        type: 'shield',
        links: [
          { id: 'cs-4', title: 'Официальная документация C#', note: 'Microsoft Docs на русском', format: 'Docs', url: 'https://learn.microsoft.com/ru-ru/dotnet/csharp/' },
          { id: 'cs-5', title: 'Справочник API .NET', note: 'Классы и библиотеки платформы', format: 'Docs', url: 'https://learn.microsoft.com/ru-ru/dotnet/api/' }
        ]
      }
    ]
  },
  {
    id: 'cpp-c',
    name: 'C++ И C',
    meta: 'C17 / C++23 • Системный код',
    category: 'systems',
    icon: 'cpp',
    sections: [
      {
        title: 'УЧЕБНИКИ',
        type: 'book',
        links: [
          { id: 'cp-1', title: 'LearnCpp.com', note: 'Лучший актуальный учебник по C++', format: 'Учебник', url: 'https://www.learncpp.com/' },
          { id: 'cp-2', title: 'Метанит — Язык C', note: 'Основы классического C на русском', format: 'Учебник', url: 'https://metanit.com/c/tutorial/' }
        ]
      },
      {
        title: 'КОНСПЕКТЫ',
        type: 'scroll',
        links: [
          { id: 'cp-3', title: 'CppCoreGuidelines', note: 'Правила хорошего тона от создателей', format: 'Гайд', url: 'https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines' },
          { id: 'cp-4', title: 'Learn X in Y minutes — C++', note: 'Сжатый конспект возможностей', format: 'Заметки', url: 'https://learnxinyminutes.com/c++/' }
        ]
      },
      {
        title: 'ДОКУМЕНТАЦИЯ',
        type: 'shield',
        links: [
          { id: 'cp-5', title: 'Справочник cppreference (C и C++)', note: 'Главный технический справочник', format: 'Docs', url: 'https://en.cppreference.com/' }
        ]
      }
    ]
  },
  {
    id: 'sql',
    name: 'SQL',
    meta: 'PostgreSQL • Базы данных',
    category: 'backend',
    icon: 'sql',
    sections: [
      {
        title: 'УЧЕБНИКИ',
        type: 'book',
        links: [
          { id: 'sq-1', title: 'SQL Academy', note: 'Интерактивный тренажёр на русском', format: 'Тренажёр', url: 'https://sql-academy.org/ru' },
          { id: 'sq-2', title: 'SQLBolt', note: 'Пошаговые интерактивные уроки', format: 'Учебник', url: 'https://sqlbolt.com/' }
        ]
      },
      {
        title: 'КОНСПЕКТЫ',
        type: 'scroll',
        links: [
          { id: 'sq-3', title: 'SQL Cheat Sheet', note: 'Шпаргалка по запросам sqltutorial.org', format: 'Шпаргалка', url: 'https://www.sqltutorial.org/sql-cheat-sheet/' },
          { id: 'sq-4', title: 'Learn X in Y minutes — SQL', note: 'Конспект базовых команд', format: 'Заметки', url: 'https://learnxinyminutes.com/sql/' }
        ]
      },
      {
        title: 'ДОКУМЕНТАЦИЯ',
        type: 'shield',
        links: [
          { id: 'sq-5', title: 'Документация PostgreSQL (Postgres Pro)', note: 'Эталонный перевод на русский', format: 'Docs', url: 'https://postgrespro.ru/docs/postgresql' }
        ]
      }
    ]
  },
  {
    id: 'go',
    name: 'GO (GOLANG)',
    meta: 'Go 1.2x • Микросервисы',
    category: 'backend',
    icon: 'go',
    sections: [
      {
        title: 'УЧЕБНИКИ',
        type: 'book',
        links: [
          { id: 'go-1', title: 'A Tour of Go', note: 'Официальный интерактивный тур', format: 'Курс', url: 'https://go.dev/tour/' },
          { id: 'go-2', title: 'Go by Example', note: 'Изучение на практических примерах', format: 'Примеры', url: 'https://gobyexample.com/' }
        ]
      },
      {
        title: 'КОНСПЕКТЫ',
        type: 'scroll',
        links: [
          { id: 'go-3', title: 'Effective Go', note: 'Как писать идиоматичный код на Go', format: 'Гайд', url: 'https://go.dev/doc/effective_go' },
          { id: 'go-4', title: 'Learn X in Y minutes — Go', note: 'Быстрый конспект по синтаксису', format: 'Заметки', url: 'https://learnxinyminutes.com/go/' }
        ]
      },
      {
        title: 'ДОКУМЕНТАЦИЯ',
        type: 'shield',
        links: [
          { id: 'go-5', title: 'Официальная документация Go', note: 'go.dev/doc', format: 'Docs', url: 'https://go.dev/doc/' }
        ]
      }
    ]
  },
  {
    id: 'rust',
    name: 'RUST',
    meta: 'Edition 2021+ • Безопасный код',
    category: 'systems',
    icon: 'rust',
    sections: [
      {
        title: 'УЧЕБНИКИ',
        type: 'book',
        links: [
          { id: 'rs-1', title: 'The Rust Programming Language', note: '«Растбук» в переводе на русский', format: 'Книга', url: 'https://doc.rust-lang.ru/book/' },
          { id: 'rs-2', title: 'Rustlings', note: 'Упражнения на исправление кода', format: 'Практика', url: 'https://github.com/rust-lang/rustlings' }
        ]
      },
      {
        title: 'КОНСПЕКТЫ',
        type: 'scroll',
        links: [
          { id: 'rs-3', title: 'Rust by Example (на русском)', note: 'Примеры с пояснениями', format: 'Примеры', url: 'https://doc.rust-lang.ru/rust-by-example/' },
          { id: 'rs-4', title: 'Rust Language Cheat Sheet', note: 'Большая шпаргалка по языку', format: 'Шпаргалка', url: 'https://cheats.rs/' }
        ]
      },
      {
        title: 'ДОКУМЕНТАЦИЯ',
        type: 'shield',
        links: [
          { id: 'rs-5', title: 'Официальная документация Rust', note: 'doc.rust-lang.org', format: 'Docs', url: 'https://doc.rust-lang.org/' },
          { id: 'rs-6', title: 'Справочник крейтов Docs.rs', note: 'Документация библиотек экосистемы', format: 'Crates', url: 'https://docs.rs/' }
        ]
      }
    ]
  },
  {
    id: 'php',
    name: 'PHP',
    meta: 'PHP 8.x • Веб-бэкенд',
    category: 'web',
    icon: 'php',
    sections: [
      {
        title: 'УЧЕБНИКИ',
        type: 'book',
        links: [
          { id: 'ph-1', title: 'PHP: Правильный путь', note: 'Современные стандарты разработки', format: 'Гайд', url: 'https://phptherightway.com/' },
          { id: 'ph-2', title: 'Метанит — Руководство по PHP', note: 'Учебник с нуля на русском', format: 'Учебник', url: 'https://metanit.com/php/tutorial/' }
        ]
      },
      {
        title: 'КОНСПЕКТЫ',
        type: 'scroll',
        links: [
          { id: 'ph-3', title: 'Стандарты кодирования PSR', note: 'Спецификации PHP-FIG', format: 'PSR', url: 'https://www.php-fig.org/psr/' },
          { id: 'ph-4', title: 'Learn X in Y minutes — PHP', note: 'Быстрый конспект основ', format: 'Заметки', url: 'https://learnxinyminutes.com/php/' }
        ]
      },
      {
        title: 'ДОКУМЕНТАЦИЯ',
        type: 'shield',
        links: [
          { id: 'ph-5', title: 'Официальное руководство PHP', note: 'На русском с заметками сообщества', format: 'Docs', url: 'https://www.php.net/manual/ru/' }
        ]
      }
    ]
  }
];

// =========================================================================
// SVG-ИКОНКИ ЯЗЫКОВ (в единой готической палитре золота и рубина)
// =========================================================================
const LANG_ICONS = {
  python: `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.5S4 6 4 10.1c0 4.1 2.2 3.9 2.2 3.9h1.3v-1.9s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2.1V4.2S16 2 11.9 2zm-1.8 1.3a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" fill="#cbb68a"/>
      <path d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6S20 18 20 13.9c0-4.1-2.2-3.9-2.2-3.9h-1.3v1.9s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2.1v3.6S8 22 12.1 22zm1.8-1.3a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" fill="#b8293d"/>
    </svg>`,
  js: `
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="#cbb68a" stroke-width="1.5" fill="rgba(184,41,61,0.18)"/>
      <text x="12" y="15.8" text-anchor="middle" fill="#e8e4dc" font-family="Cinzel, serif" font-weight="700" font-size="10">JS</text>
    </svg>`,
  ts: `
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="#cbb68a" stroke-width="1.5" fill="rgba(90,120,170,0.22)"/>
      <text x="12" y="15.8" text-anchor="middle" fill="#e8e4dc" font-family="Cinzel, serif" font-weight="700" font-size="10">TS</text>
    </svg>`,
  htmlcss: `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" stroke="#cbb68a" stroke-width="1.5" fill="rgba(184,41,61,0.18)"/>
      <path d="M9.5 9.5L7.5 12l2 2.5M14.5 9.5l2 2.5-2 2.5M13 8.5l-2 7" stroke="#e8e4dc" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
  java: `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M5 10h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5z" stroke="#cbb68a" stroke-width="1.5" fill="rgba(184,41,61,0.2)"/>
      <path d="M16 11h2a2 2 0 0 1 0 4h-2" stroke="#cbb68a" stroke-width="1.5"/>
      <path d="M8.5 7c0-1.2 1.2-1.5 1.2-2.8M12 7c0-1.2 1.2-1.5 1.2-2.8" stroke="#b8293d" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M4 21h14" stroke="#cbb68a" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
  csharp: `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" stroke="#cbb68a" stroke-width="1.5" fill="rgba(143,29,44,0.22)"/>
      <text x="12" y="15.5" text-anchor="middle" fill="#e8e4dc" font-family="Cinzel, serif" font-weight="700" font-size="9.5">C#</text>
    </svg>`,
  cpp: `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" stroke="#cbb68a" stroke-width="1.5" fill="rgba(184,41,61,0.18)"/>
      <text x="12" y="15.5" text-anchor="middle" fill="#e8e4dc" font-family="Cinzel, serif" font-weight="700" font-size="8.5">C++</text>
    </svg>`,
  sql: `
    <svg viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="#cbb68a" stroke-width="1.5" fill="rgba(184,41,61,0.2)"/>
      <path d="M5 6v12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" stroke="#cbb68a" stroke-width="1.5"/>
      <path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" stroke="#b8293d" stroke-width="1.4"/>
    </svg>`,
  go: `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#cbb68a" stroke-width="1.5" fill="rgba(184,41,61,0.18)"/>
      <text x="12" y="15.5" text-anchor="middle" fill="#e8e4dc" font-family="Cinzel, serif" font-weight="700" font-size="9.5">GO</text>
    </svg>`,
  rust: `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="7.5" stroke="#cbb68a" stroke-width="1.6" stroke-dasharray="3 2" fill="rgba(184,41,61,0.2)"/>
      <text x="12" y="15.8" text-anchor="middle" fill="#e8e4dc" font-family="Cinzel, serif" font-weight="700" font-size="10.5">R</text>
    </svg>`,
  php: `
    <svg viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="12" rx="9.5" ry="6.2" stroke="#cbb68a" stroke-width="1.5" fill="rgba(184,41,61,0.2)"/>
      <text x="12" y="14.8" text-anchor="middle" fill="#e8e4dc" font-family="Cinzel, serif" font-weight="700" font-size="7.8">PHP</text>
    </svg>`
};

const SECTION_ICONS = {
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  scroll: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
};

const LINK_ICONS = {
  external: `<svg class="external-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  bookmark: (saved) => `<svg viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/></svg>`
};

// =========================================================================
// СОСТОЯНИЕ И DOM-ЭЛЕМЕНТЫ
// =========================================================================
let activeCategory = 'all';
let searchQuery = '';
let savedBookmarks = JSON.parse(localStorage.getItem('codex_bookmarks') || '[]');
let activeDropdownIndex = -1;
let currentDropdownItems = [];

const foldersGrid = document.getElementById('foldersGrid');
const emptyState = document.getElementById('emptyState');
const searchWrapper = document.getElementById('searchWrapper');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchDropdown = document.getElementById('searchDropdown');
const dropdownList = document.getElementById('dropdownList');
const filterTabs = document.getElementById('filterTabs');
const bookmarksCountEl = document.getElementById('bookmarksCount');
const showBookmarksBtn = document.getElementById('showBookmarksBtn');
const statFoldersEl = document.getElementById('statFolders');
const statLinksEl = document.getElementById('statLinks');
const heroIconsTrack = document.getElementById('heroIconsTrack');

const cardElements = new Map();

function updateStats() {
  const totalLinks = FOLDERS_DATA.reduce(
    (sum, folder) => sum + folder.sections.reduce((s, sec) => s + sec.links.length, 0),
    0
  );
  statFoldersEl.textContent = `${FOLDERS_DATA.length} папок`;
  statLinksEl.textContent = `${totalLinks} источников`;
  bookmarksCountEl.textContent = savedBookmarks.length;
}

// =========================================================================
// КАРУСЕЛЬ ИКОНОК НАПРОТИВ "КОДЕКС ВЫЧИСЛЕНИЙ"
// =========================================================================
function initHeroCarousel() {
  const items = [...FOLDERS_DATA, ...FOLDERS_DATA];
  heroIconsTrack.innerHTML = items.map(folder => `
    <button 
      class="orbit-icon-btn" 
      type="button" 
      data-lang="${folder.name}" 
      title="Открыть папку ${folder.name}"
    >
      ${LANG_ICONS[folder.icon] || LANG_ICONS.python}
    </button>
  `).join('');

  heroIconsTrack.addEventListener('click', (e) => {
    const btn = e.target.closest('.orbit-icon-btn');
    if (!btn) return;
    selectLanguageFromPalette(btn.dataset.lang);
  });
}

// =========================================================================
// ВЫПАДАЮЩАЯ ПАЛИТРА ПОИСКА В СТИЛЕ VS CODE
// =========================================================================
function buildDropdownItems(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  const results = [];

  FOLDERS_DATA.forEach(folder => {
    const linksCount = folder.sections.reduce((acc, s) => acc + s.links.length, 0);
    if (!q || folder.name.toLowerCase().includes(q) || folder.meta.toLowerCase().includes(q)) {
      results.push({
        type: 'folder',
        icon: folder.icon,
        title: folder.name,
        subtitle: `${folder.meta} • ${linksCount} источников`,
        tag: 'Папка',
        value: folder.name
      });
    }
  });

  if (q) {
    FOLDERS_DATA.forEach(folder => {
      folder.sections.forEach(section => {
        section.links.forEach(link => {
          if (
            link.title.toLowerCase().includes(q) ||
            (link.note && link.note.toLowerCase().includes(q)) ||
            link.format.toLowerCase().includes(q)
          ) {
            results.push({
              type: 'link',
              icon: folder.icon,
              title: link.title,
              subtitle: `${folder.name} • ${link.note || section.title}`,
              tag: link.format,
              value: link.title,
              url: link.url
            });
          }
        });
      });
    });
  }

  return results;
}

function renderSearchDropdown() {
  currentDropdownItems = buildDropdownItems(searchInput.value);
  activeDropdownIndex = currentDropdownItems.length > 0 ? 0 : -1;

  if (currentDropdownItems.length === 0) {
    dropdownList.innerHTML = `<div class="dropdown-empty">Ничего не найдено по запросу «${searchInput.value}»</div>`;
    return;
  }

  dropdownList.innerHTML = currentDropdownItems.map((item, idx) => `
    <button 
      type="button" 
      class="dropdown-item ${idx === activeDropdownIndex ? 'is-active' : ''}" 
      data-index="${idx}"
      role="option"
    >
      <span class="dropdown-item-icon">${LANG_ICONS[item.icon] || LANG_ICONS.python}</span>
      <span class="dropdown-item-main">
        <span class="dropdown-item-title">${item.title}</span>
        <span class="dropdown-item-sub">${item.subtitle}</span>
      </span>
      <span class="dropdown-item-tag">${item.tag}</span>
    </button>
  `).join('');
}

function openSearchDropdown() {
  renderSearchDropdown();
  searchDropdown.classList.remove('hidden');
  searchInput.setAttribute('aria-expanded', 'true');
}

function closeSearchDropdown() {
  searchDropdown.classList.add('hidden');
  searchInput.setAttribute('aria-expanded', 'false');
  activeDropdownIndex = -1;
}

function updateActiveDropdownItem() {
  const buttons = dropdownList.querySelectorAll('.dropdown-item');
  buttons.forEach((btn, idx) => {
    const isActive = idx === activeDropdownIndex;
    btn.classList.toggle('is-active', isActive);
    if (isActive) {
      btn.scrollIntoView({ block: 'nearest' });
    }
  });
}

function selectLanguageFromPalette(queryValue) {
  if (activeCategory !== 'all') {
    activeCategory = 'all';
    filterTabs.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.category === 'all');
    });
  }
  searchInput.value = queryValue;
  searchQuery = queryValue;
  closeSearchDropdown();
  updateFoldersAnimated();
}

function chooseDropdownItem(index) {
  const item = currentDropdownItems[index];
  if (!item) return;
  selectLanguageFromPalette(item.value);
}

// =========================================================================
// ПЕРВИЧНЫЙ РЕНДЕР ПАПОК И АНИМАЦИЯ FLIP
// =========================================================================
function initFoldersDOM() {
  foldersGrid.innerHTML = '';

  FOLDERS_DATA.forEach((folder, index) => {
    const card = document.createElement('article');
    card.className = 'folder-card';
    card.dataset.id = folder.id;
    card.dataset.index = index;

    card.innerHTML = `
      <div class="folder-tab-ornament"></div>
      <div class="folder-header">
        <div class="lang-shield">
          ${LANG_ICONS[folder.icon] || LANG_ICONS.python}
        </div>
        <div class="folder-title-group">
          <h2 class="folder-name">${folder.name}</h2>
          <span class="folder-meta">${folder.meta}</span>
        </div>
      </div>
      <div class="folder-body">
        ${folder.sections.map((section, sIdx) => `
          <div class="folder-section" data-section-index="${sIdx}">
            <h3 class="section-heading">
              ${SECTION_ICONS[section.type] || ''}
              <span>${section.title}</span>
            </h3>
            <div class="links-list">
              ${section.links.map(link => {
                const isSaved = savedBookmarks.includes(link.id);
                const isRealUrl = link.url && link.url !== '#';
                return `
                  <a 
                    href="${link.url}" 
                    class="link-row"
                    data-link-id="${link.id}"
                    ${isRealUrl ? 'target="_blank" rel="noopener noreferrer"' : ''}
                  >
                    <span class="link-icon">${SECTION_ICONS[section.type] || ''}</span>
                    <span class="link-text-wrap">
                      <span class="link-title" title="${link.title}">${link.title}</span>
                      ${link.note ? `<span class="link-note">${link.note}</span>` : ''}
                    </span>
                    <span class="link-badge">${link.format}</span>
                    <span class="link-actions">
                      <button 
                        class="bookmark-btn ${isSaved ? 'saved' : ''}" 
                        data-id="${link.id}"
                        title="${isSaved ? 'Убрать из избранного' : 'В избранное'}"
                      >
                        ${LINK_ICONS.bookmark(isSaved)}
                      </button>
                      ${LINK_ICONS.external}
                    </span>
                  </a>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    card.querySelectorAll('.bookmark-btn').forEach(btn => {
      btn.addEventListener('click', (e) => toggleBookmark(btn.dataset.id, e));
    });

    foldersGrid.appendChild(card);
    cardElements.set(folder.id, card);
  });
}

function toggleBookmark(linkId, event) {
  event.preventDefault();
  event.stopPropagation();

  const isRemoving = savedBookmarks.includes(linkId);
  if (isRemoving) {
    savedBookmarks = savedBookmarks.filter(id => id !== linkId);
  } else {
    savedBookmarks.push(linkId);
  }

  localStorage.setItem('codex_bookmarks', JSON.stringify(savedBookmarks));

  const btn = document.querySelector(`.bookmark-btn[data-id="${linkId}"]`);
  if (btn) {
    const saved = !isRemoving;
    btn.classList.toggle('saved', saved);
    btn.title = saved ? 'Убрать из избранного' : 'В избранное';
    btn.innerHTML = LINK_ICONS.bookmark(saved);
  }

  updateStats();

  if (activeCategory === 'bookmarks') {
    updateFoldersAnimated();
  }
}

function resetLeavingState(card) {
  if (card._hideTimer) {
    clearTimeout(card._hideTimer);
    card._hideTimer = null;
  }
  card.classList.remove('is-leaving-left', 'is-leaving-right');
  card.style.position = '';
  card.style.top = '';
  card.style.left = '';
  card.style.width = '';
  card.style.margin = '';
}

function updateFoldersAnimated() {
  const query = searchQuery.trim().toLowerCase();
  const gridRect = foldersGrid.getBoundingClientRect();
  const gridCenterX = gridRect.left + gridRect.width / 2;

  const firstRects = new Map();
  cardElements.forEach((card, id) => {
    const isCurrentlyVisible =
      !card.classList.contains('is-hidden') &&
      !card.classList.contains('is-leaving-left') &&
      !card.classList.contains('is-leaving-right');

    if (isCurrentlyVisible) {
      firstRects.set(id, card.getBoundingClientRect());
    }
  });

  const visibleIds = new Set();
  const leavingCards = [];
  const enteringCards = [];

  FOLDERS_DATA.forEach((folder, idx) => {
    const card = cardElements.get(folder.id);
    const categoryMatches =
      activeCategory === 'all' ||
      activeCategory === 'bookmarks' ||
      folder.category === activeCategory;

    const folderMatchesQuery =
      query.length > 0 &&
      (folder.name.toLowerCase().includes(query) ||
        folder.meta.toLowerCase().includes(query));

    let visibleLinksInFolder = 0;

    if (categoryMatches) {
      folder.sections.forEach((section, sIdx) => {
        const secEl = card.querySelector(`.folder-section[data-section-index="${sIdx}"]`);
        let visibleInSection = 0;

        section.links.forEach(link => {
          const linkEl = secEl.querySelector(`.link-row[data-link-id="${link.id}"]`);
          let showLink = true;

          if (activeCategory === 'bookmarks' && !savedBookmarks.includes(link.id)) {
            showLink = false;
          } else if (query && !folderMatchesQuery) {
            showLink =
              link.title.toLowerCase().includes(query) ||
              (link.note && link.note.toLowerCase().includes(query)) ||
              link.format.toLowerCase().includes(query);
          }

          linkEl.classList.toggle('hidden', !showLink);
          if (showLink) visibleInSection++;
        });

        secEl.classList.toggle('hidden', visibleInSection === 0);
        visibleLinksInFolder += visibleInSection;
      });
    }

    const shouldBeVisible = categoryMatches && visibleLinksInFolder > 0;
    const wasVisible = firstRects.has(folder.id);

    card.classList.toggle('is-search-match', shouldBeVisible && query.length > 0);

    if (shouldBeVisible) {
      visibleIds.add(folder.id);
      resetLeavingState(card);
      if (card.classList.contains('is-hidden') || !wasVisible) {
        card.classList.remove('is-hidden');
        enteringCards.push({ card, idx });
      }
    } else {
      if (wasVisible) {
        leavingCards.push({ card, rect: firstRects.get(folder.id), idx });
      } else if (!card.classList.contains('is-leaving-left') && !card.classList.contains('is-leaving-right')) {
        resetLeavingState(card);
        card.classList.add('is-hidden');
      }
    }
  });

  leavingCards.forEach(({ card, rect, idx }) => {
    resetLeavingState(card);
    card.style.position = 'absolute';
    card.style.top = `${rect.top - gridRect.top}px`;
    card.style.left = `${rect.left - gridRect.left}px`;
    card.style.width = `${rect.width}px`;
    card.style.margin = '0';

    const cardCenterX = rect.left + rect.width / 2;
    let goLeft;
    if (Math.abs(cardCenterX - gridCenterX) < 30) {
      goLeft = idx % 2 === 0;
    } else {
      goLeft = cardCenterX < gridCenterX;
    }

    card.offsetHeight;
    card.classList.add(goLeft ? 'is-leaving-left' : 'is-leaving-right');

    card._hideTimer = setTimeout(() => {
      resetLeavingState(card);
      card.classList.add('is-hidden');
    }, 460);
  });

  const animatedStaying = [];
  visibleIds.forEach(id => {
    const firstRect = firstRects.get(id);
    if (!firstRect) return;

    const card = cardElements.get(id);
    const lastRect = card.getBoundingClientRect();
    const dx = firstRect.left - lastRect.left;
    const dy = firstRect.top - lastRect.top;

    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
      card.style.transition = 'none';
      card.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      animatedStaying.push(card);
    }
  });

  enteringCards.forEach(({ card, idx }) => {
    const fromX = idx % 2 === 0 ? -90 : 90;
    card.style.transition = 'none';
    card.style.opacity = '0';
    card.style.transform = `translate3d(${fromX}px, 16px, 0) scale(0.95)`;
  });

  if (animatedStaying.length > 0 || enteringCards.length > 0) {
    foldersGrid.offsetHeight;

    requestAnimationFrame(() => {
      animatedStaying.forEach(card => {
        card.style.transition = '';
        card.style.transform = '';
      });

      enteringCards.forEach(({ card }) => {
        card.style.transition = '';
        card.style.opacity = '';
        card.style.transform = '';
      });
    });
  }

  emptyState.classList.toggle('hidden', visibleIds.size > 0);
}

// =========================================================================
// СОБЫТИЯ
// =========================================================================
searchInput.addEventListener('focus', () => {
  openSearchDropdown();
});

searchInput.addEventListener('click', () => {
  openSearchDropdown();
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  openSearchDropdown();
  updateFoldersAnimated();
});

searchInput.addEventListener('keydown', (e) => {
  if (searchDropdown.classList.contains('hidden')) {
    if (e.key === 'ArrowDown') {
      openSearchDropdown();
    }
    return;
  }

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (currentDropdownItems.length > 0) {
      activeDropdownIndex = (activeDropdownIndex + 1) % currentDropdownItems.length;
      updateActiveDropdownItem();
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (currentDropdownItems.length > 0) {
      activeDropdownIndex = (activeDropdownIndex - 1 + currentDropdownItems.length) % currentDropdownItems.length;
      updateActiveDropdownItem();
    }
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (activeDropdownIndex >= 0 && currentDropdownItems[activeDropdownIndex]) {
      chooseDropdownItem(activeDropdownIndex);
    } else {
      closeSearchDropdown();
    }
  } else if (e.key === 'Escape') {
    closeSearchDropdown();
  }
});

dropdownList.addEventListener('mousedown', (e) => {
  const itemBtn = e.target.closest('.dropdown-item');
  if (!itemBtn) return;
  e.preventDefault();
  chooseDropdownItem(Number(itemBtn.dataset.index));
});

searchBtn.addEventListener('click', () => {
  if (searchDropdown.classList.contains('hidden')) {
    searchInput.focus();
    openSearchDropdown();
  } else {
    closeSearchDropdown();
  }
});

document.addEventListener('click', (e) => {
  if (!searchWrapper.contains(e.target)) {
    closeSearchDropdown();
  }
});

filterTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;

  filterTabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeCategory = btn.dataset.category;
  updateFoldersAnimated();
});

showBookmarksBtn.addEventListener('click', () => {
  activeCategory = 'bookmarks';
  filterTabs.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.category === 'bookmarks');
  });
  updateFoldersAnimated();
});

// Инициализация
initHeroCarousel();
initFoldersDOM();
updateStats();
