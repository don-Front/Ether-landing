# Ether

Лендинг AI-генератора изображений. Тёмный интерфейс, лаймовые акценты и живой промпт: ввёл описание — получил кадр.

**Макет:** [Ether — AI Image Generator Website](https://www.figma.com/design/IzhDg9l3MtO1dB2JNDf1cx/Ether---AI-Image-Generator-Website--Community-?node-id=1-2&t=BHcn7pJNYxuVDfWN-1)

## Что на странице

- Шапка с разделами Learn, Build, Product и Community
- Герой: заголовок, коллаж и кнопка Try Free
- Лента интеграций
- Две карточки студии: пресеты YouTube и Podcast, поле промпта и Generate
- Цифры сообщества: 10.2M+ аккаунтов, 300+ проектов, 1000+ тем
- Галерея Journey Through Art of community
- Футер со ссылками и соцсетями

На узком экране меню сворачивается в кнопку. Try Free прокручивает страницу к генератору.

## Стек

React 19, TypeScript, Vite. Шрифты — Darker Grotesque и Work Sans.

## Запуск

```bash
npm install
npm run dev
```

Сайт откроется на `http://127.0.0.1:5173/`.

| Команда | Что делает |
| --- | --- |
| `npm run dev` | локальная разработка |
| `npm run build` | проверка типов и сборка |
| `npm run preview` | просмотр собранной версии |
| `npm run lint` | проверка oxlint |

## Структура

```
src/
  App.tsx                 состояние промпта и результата
  components/             секции лендинга
  index.css               стили
public/images/            кадры галереи и героя
```
