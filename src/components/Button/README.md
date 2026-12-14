# Компонент `Button`

Універсальний багаторазовий React-компонент кнопки за аналогією з Bootstrap. Підтримує кольорові варіанти, контурний режим, три розміри, стани (`disabled`, `loading`, `active`, `pressed`, `hover`, `focus`), іконки, різні HTML-теги, роботу у формах та стандарти доступності (клавіатура й ARIA).

## Підключення

```jsx
import Button from './components/Button/Button.jsx'
```

## API властивостей (Props)

| Властивість | Тип | За замовчуванням | Опис |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'light' \| 'dark' \| 'outline-primary' \| 'outline-secondary' \| 'outline-success' \| 'outline-danger' \| 'outline-warning' \| 'outline-info' \| 'outline-light' \| 'outline-dark'` | `'primary'` | Кольоровий стиль кнопки (суцільний або контурний). |
| `color` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'light' \| 'dark'` | — | Псевдонім для `variant` (зворотна сумісність). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Розмір кнопки: маленька (`sm`), стандартна (`md`), велика (`lg`). |
| `tag` | `'button' \| 'a' \| 'input'` | `'button'` | HTML-тег, який буде відрендерено. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Тип для `<button>` та `<input>`. |
| `outline` | `boolean` | `false` | Вмикає контурний стиль (прозорий фон і кольорова рамка). |
| `disabled` | `boolean` | `false` | Вимикає кнопку та блокує натискання. |
| `loading` | `boolean` | `false` | Показує анімований індикатор завантаження, встановлює `aria-busy="true"` і блокує повторні натискання. |
| `active` | `boolean` | `false` | Застосовує стилізацію активного стану. |
| `pressed` | `boolean` | `undefined` | Керує станом натискання та автоматично передає `aria-pressed`. |
| `fullWidth` | `boolean` | `false` | Розтягує кнопку на 100% ширини контейнера. |
| `rounded` | `boolean` | `false` | Збільшує округлення кутів (`0.85rem`). |
| `pill` | `boolean` | `false` | Повністю округлена форма капсули (`9999px`). Має пріоритет над `rounded`. |
| `icon` | `ReactNode` | `null` | Іконка (SVG або елемент) всередині кнопки (для `button` та `a`). |
| `iconPosition` | `'left' \| 'right'` | `'left'` | Позиція іконки відносно тексту. |
| `href` | `string` | `'#'` | Посилання при `tag="a"`. Автоматично прибирається, коли кнопка вимкнена. |
| `value` | `string` | — | Текст для `tag="input"` (якщо не передано, береться з `children`). |
| `title` | `string` | `undefined` | Текст спливаючої підказки при наведенні. |
| `className` | `string` | `''` | Додатковий CSS-клас для перевизначення стилів. |
| `onClick` | `(event) => void` | `undefined` | Обробник кліку. Не викликається під час `disabled` або `loading`. |
| `children` | `ReactNode` | `undefined` | Вміст кнопки (текст або елементи). |
| `ref` | `React.Ref` | `undefined` | Посилання на базовий DOM-елемент (`button`, `a` або `input`). |
| `...rest` | `HTMLAttributes` | — | Будь-які стандартні HTML та ARIA-атрибути (`id`, `name`, `form`, `aria-label`, `data-*` тощо). |

## Приклади використання

### 1. Кольорові варіанти

```jsx
<Button variant="primary">Основна</Button>
<Button variant="secondary">Другорядна</Button>
<Button variant="success">Успіх</Button>
<Button variant="danger">Видалити</Button>
<Button variant="warning">Увага</Button>
<Button variant="info">Інфо</Button>
<Button variant="light">Світла</Button>
<Button variant="dark">Темна</Button>
```

### 2. Контурні кнопки

Контурний стиль можна задавати через `variant="outline-*"` або через прапорець `outline`:

```jsx
<Button variant="outline-primary">Primary</Button>
<Button variant="outline-secondary">Secondary</Button>
<Button variant="outline-success">Success</Button>
<Button variant="outline-danger">Danger</Button>
<Button variant="warning" outline>Warning</Button>
```

### 3. Розміри

```jsx
<Button size="sm">Маленька</Button>
<Button size="md">Стандартна</Button>
<Button size="lg">Велика</Button>
```

### 4. Стани кнопки

```jsx
<Button disabled>Неактивна</Button>
<Button loading>Завантаження...</Button>
<Button active>Активна</Button>
<Button pressed={isOn} onClick={() => setIsOn(!isOn)}>
  Перемикач
</Button>
```

### 5. Іконки, форма та ширина

```jsx
<Button icon={<CheckIcon />} iconPosition="left" rounded>
  Зберегти
</Button>

<Button icon={<ArrowIcon />} iconPosition="right" pill>
  Далі
</Button>

{/* Кнопка лише з іконкою — обов'язково додавайте aria-label */}
<Button icon={<BellIcon />} pill aria-label="Сповіщення" title="Сповіщення" />

<Button fullWidth>На всю ширину</Button>
```

### 6. Вибір HTML-тегу та робота з формами

```jsx
<form onSubmit={handleSubmit} onReset={handleReset}>
  <Button tag="a" href="/docs">Посилання</Button>
  <Button tag="button" type="submit">Кнопка</Button>
  <Button tag="input" type="button" value="Введення" />
  <Button tag="input" type="submit" value="Надіслати" />
  <Button tag="input" type="reset" value="Скинути" />
</form>
```

## Доступність (Accessibility)

- **Клавіатура:** підтримка фокусу через `Tab`, активація клавішами `Enter` / `Space`, контрастне кільце фокусу (`:focus-visible`) під колір варіанта.
- **ARIA:**
  - `aria-busy="true"` під час `loading`;
  - `aria-disabled="true"` і `tabIndex={-1}` для вимкненого тегу `<a>`;
  - `aria-pressed` при передачі булевого `pressed`;
  - `aria-hidden="true"` для декоративних іконок та спінера.
- **Захист від повторних кліків:** при `disabled` або `loading` обробник `onClick` не виконується.
- **Адаптивність та рух:** стилі адаптуються під екрани `<= 576px`, а для користувачів із `prefers-reduced-motion: reduce` вимикаються зайві переходи.

## Перевизначення стилів

Клас, переданий через `className`, додається останнім у списку класів, тому власні правила легко перевизначають базові стилі `.ui-btn`:

```jsx
<Button variant="primary" className="my-custom-btn">
  Кастомна кнопка
</Button>
```
