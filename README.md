# DemoQA Playwright Automation

Пет-проект для демонстрации навыков E2E-автотестирования. Написан в рамках подготовки к вакансии **«Автотестировщик в крауд-тестирование»** в Яндекс Крауд.

> **Важно:** это учебный проект, а не коммерческий опыт. Цель — показать реальные навыки написания автотестов, работы с CI/CD и понимания архитектуры тестового фреймворка.

## Что внутри

- **Playwright + TypeScript** — современный стек для UI-автотестов
- **Page Object Model (POM)** — разделение логики страниц и тестов
- **6 тестовых сценариев** на [demoqa.com](https://demoqa.com)
- **CI/CD** — GitHub Actions с матрицей браузеров (Chromium, Firefox, WebKit)
- **Артефакты при падении** — скриншоты, видео, HTML-отчёт

## Покрытие тестами

| Модуль | Сценарии |
|--------|----------|
| Text Box | Отправка формы, валидация email |
| Check Box | Выбор вложенных чекбоксов, сворачивание дерева |
| Radio Button | Выбор Yes/Impressive, проверка disabled-состояния |
| Web Tables | Добавление записи, поиск по таблице |
| Buttons | Double click, right click, dynamic click |

## Структура проекта

```
├── .github/workflows/   # CI/CD pipeline
├── src/
│   ├── fixtures/        # Тестовые данные
│   └── pages/           # Page Object Model
├── tests/               # Тестовые спецификации
├── playwright.config.ts # Конфигурация Playwright
└── package.json
```

## Быстрый старт

### Требования

- Node.js 20+
- npm 10+

### Установка

```bash
git clone https://github.com/TheBettelheim/demoqa-playwright-automation.git
cd demoqa-playwright-automation
npm install
npx playwright install
```

### Запуск тестов

```bash
# Все тесты (headless)
npm test

# С UI-режимом Playwright
npm run test:ui

# В видимом браузере
npm run test:headed

# Только Chromium
npm run test:chromium

# Открыть HTML-отчёт
npm run report
```

## CI/CD

При каждом push и pull request в `main` GitHub Actions:

1. Устанавливает зависимости
2. Запускает тесты в трёх браузерах параллельно
3. Сохраняет HTML-отчёт и артефакты (скриншоты/видео) при падении

Workflow: [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml)

## Конфигурация Playwright

- `screenshot: only-on-failure` — скриншот только при падении
- `video: retain-on-failure` — видео сохраняется при падении
- `trace: on-first-retry` — trace для отладки flaky-тестов
- Репортеры: `list`, `html`, `json`, `junit`

## Почему demoqa.com

DemoQA — стабильная учебная площадка с типовыми UI-элементами (формы, таблицы, кнопки, чекбоксы). Она хорошо подходит для демонстрации POM-подхода и практик автотестирования без доступа к закрытому коммерческому проекту.

## Автор

**TheBettelheim** — [GitHub](https://github.com/TheBettelheim)

## Лицензия

MIT