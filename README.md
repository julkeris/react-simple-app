# simple-react-app

Навчальний React-проєкт на базі **Vite + JavaScript + SCSS + ESLint**.

## Структура проєкту

```text
src/
├── assets/
│   ├── fonts/          # Локальні шрифти Orbitron та Montserrat (.woff2 + .scss)
│   ├── icons/          # Іконки
│   └── images/         # Зображення
├── components/
│   ├── AnalogClock/    # Аналоговий SVG-годинник
│   ├── Button/         # Універсальний компонент кнопки + документація
│   ├── DigitalClock/   # Цифровий годинник
│   └── Time/           # Універсальний компонент часу (digital / analog / both)
├── containers/
│   └── Layout/         # Головний контейнер сторінки (App.jsx, App.css)
├── hooks/
│   └── useCurrentTime.js
├── main.jsx
└── main.scss
```

## Компоненти

- **Годинник (`Time`, `DigitalClock`, `AnalogClock`)** — синхронізовані цифровий та аналоговий годинники через спільний хук `useCurrentTime`.
- **Кнопка (`Button`)** — універсальна кнопка за аналогією з Bootstrap. Детальна документація: [src/components/Button/README.md](./src/components/Button/README.md).

## Скрипти

```powershell
npm.cmd install   # Встановити залежності
npm.cmd run dev   # Запустити локальний dev-сервер
npm.cmd run lint  # Перевірити код через ESLint
npm.cmd run build # Зібрати production-версію у dist/
```
