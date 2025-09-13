# Contributing to Nature SPA

Дякуємо за інтерес до нашого проекту! Ми вітаємо контрибуції від спільноти.

## 🚀 Як почати

1. **Fork репозиторій**
2. **Склонуйте свій fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/nature-spa.git
   cd nature-spa
   ```
3. **Встановіть залежності**
   ```bash
   npm install
   ```
4. **Запустіть development сервер**
   ```bash
   npm run dev
   ```

## 📝 Code Style

### TypeScript
- Використовуйте строгі типи (`strict: true`)
- Оголошуйте explicit типи для пропсів компонентів
- Використовуйте `enum` або `as const` для констант
- Не використовуйте `any` без веской причини

### React
- Використовуйте функціональні компоненти з hooks
- Мемоізуйте компоненти та колбеки за потреби
- Виносіть складну логіку в custom hooks
- Дотримуйтесь принципів Clean Architecture

### Стилізація
- Використовуйте MUI `sx` prop для стилів
- Дотримуйтесь дизайн системи проекту
- Уникайте inline стилів без необхідності
- Використовуйте токени теми для кольорів та спейсингу

### Імена
- Компоненти: `PascalCase` (наприклад, `UserProfile`)
- Hooks: `camelCase` з префіксом `use` (наприклад, `useScrollSpy`)
- Файли: відповідають імені основного експорту
- Константи: `SCREAMING_SNAKE_CASE`

## 🧪 Тестування

Перед створенням PR переконайтеся, що:

```bash
# Всі тести проходять
npm run test

# Лінтинг без помилок
npm run lint

# Код відформатований
npm run format

# TypeScript компілюється
npm run type-check
```

### Що тестувати
- Utility функції (100% покриття)
- Custom hooks
- Складні компоненти з логікою
- API сервіси та stores

### Приклад тесту
```typescript
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MyComponent } from './MyComponent'

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent title="Test" />)
    expect(screen.getByText('Test')).toBeInTheDocument()
  })
})
```

## 📁 Структура проекту

Дотримуйтесь FSD архітектури:

```
src/
├── app/          # Ініціалізація (providers, routes)
├── entities/     # Бізнес-сутності (user, theme)  
├── features/     # Фічі (auth, search)
├── pages/        # Сторінки (Home, Auth)
├── widgets/      # UI блоки (Header, Footer)
└── shared/       # Загальні ресурси
```

### Де розміщувати код
- **shared/components** - переважені UI компоненти
- **shared/hooks** - переважені React hooks
- **shared/lib** - утиліти та хелпери
- **features/** - конкретний функціонал
- **widgets/** - великі UI блоки

## 🐛 Bug Reports

Використовуйте GitHub Issues з шаблоном:

```markdown
**Опис проблеми**
Короткий опис того, що не працює.

**Кроки для відтворення**
1. Перейти на '...'
2. Натиснути на '....'
3. Побачити помилку

**Очікувана поведінка**
Що має відбуватися.

**Скріншоти**
Якщо є, додайте скріншоти.

**Середовище:**
- OS: [e.g. Windows 11]
- Browser: [e.g. Chrome 120]
- Node: [e.g. 20.10.0]
```

## ✨ Feature Requests

Для нових фічей створіть Issue з описом:
- Проблема, яку вирішує фіча
- Запропонований розв'язок
- Альтернативні варіанти
- Додаткова інформація

## 🔀 Pull Request Process

1. **Створіть feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Зробіть зміни та commit**
   ```bash
   git add .
   git commit -m "feat: add amazing feature
   
   - Add new component
   - Update tests
   - Update documentation"
   ```

3. **Push та створіть PR**
   ```bash
   git push origin feature/amazing-feature
   ```

### Commit Messages

Використовуйте [Conventional Commits](https://conventionalcommits.org/):

- `feat:` - нова фіча
- `fix:` - виправлення бага
- `docs:` - зміни документації  
- `style:` - форматування (без зміни логіки)
- `refactor:` - рефакторинг коду
- `test:` - додавання тестів
- `chore:` - зміни збірки або допоміжних інструментів

### PR Template

```markdown
## Опис
Короткий опис змін.

## Тип зміни
- [ ] Bug fix
- [ ] New feature  
- [ ] Breaking change
- [ ] Documentation update

## Тестування
- [ ] Тести проходять локально
- [ ] Додано нові тести
- [ ] Протестовано в браузері

## Скріншоти
Додайте скріншоти якщо є візуальні зміни.
```

## 🎯 Пріоритетні напрямки

- **Доступність (a11y)** - покращення для користувачів з обмеженнями
- **Продуктивність** - оптимізація завантаження та рендерингу
- **Мобільний досвід** - покращення на малих екранах
- **Інтернаціоналізація** - підтримка мультимовності
- **Тестування** - збільшення покриття тестами

## ❓ Питання

Якщо у вас є питання:
- Створіть GitHub Issue з тегом `question`
- Напишіть на email: androsukmisa3@gmail.com
- Телеграм: [@qwichsj](https://t.me/@qwichsj)

## 📄 Ліцензія

Контрибучиючи в проект, ви погоджуєтеся з тим, що ваші внески будуть ліцензовані під MIT License.

---

**Дякуємо за ваш внесок у Nature SPA! 🌿**