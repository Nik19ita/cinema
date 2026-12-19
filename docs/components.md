# Слои и страницы

Общие части приложения находятся в `src/layers/`. После переноса файлов и компонентов оставшиеся пустые папки удаляются. Страницы и их локальные
секции остаются в `src/pages/`.

```text
src/
  App.tsx                    # маршруты и общий каркас
  layers/
    ui-kit/                # Button, Input, Typography, ErrorMessage,
                            # Loader, Spinner, ImageWithFallback
    entities/
      movie/                # MovieCard, MovieCardList, MovieMetadata, isFilm
    features/
      auth/                 # вход, регистрация, выход и ссылка аккаунта
      search/               # MovieSearch, SearchSuggestions, SearchSuggestionCard
      favorite-movie/       # FavoriteButton и его хук
      watch-trailer/        # TrailerButton и TrailerPlayer
    widgets/
      auth/                 # AuthDialog
      movie-hero/           # MovieHero
      navigation/           # Header, Footer
  pages/
    MainPage/sections/
    AboutFilmPage/sections/
    GenrePage/
    GenresPage/sections/
    UserPage/sections/
```

## Границы слоёв

- `ui-kit` содержит переиспользуемые элементы без предметной логики. Компоненты
  получают данные и обработчики через props; не обращаются к API, Redux или
  роутеру. Их типы пропсов лежат в соседних `types.ts` и экспортируются через
  `index.ts`.
  `Typography` — обязательный компонент для видимого текста приложения.
  Компонент принимает `tag` (`h1`, `h2`, `h3`, `span` или `p`) и вариант,
  который доступен только для выбранного тега:

  - `h1`: `hero-title`
  - `h2`: `page-title`, `section-title`
  - `h3`: `card-title`, `profile-title`
  - `span`: `metadata`, `label`, `caption`, `button`
  - `p`: `description`, `body`, `nav-menu`, `message`

  Классы формируются по шаблону `typography--{tag}-{variant}`. Размеры
  адаптируются для мобильных экранов
  (до 650 px), планшетов (650–1023 px) и широких экранов. Текст кнопок
  оформляется как `span` с вариантом `button`; поле `Input` использует стиль
  `p` с вариантом `body`.

```tsx
<Typography tag="p" variant="description">
  Описание фильма
</Typography>

<Typography tag="p" variant="nav-menu">
  Главная
</Typography>
```

- `entities/movie` содержит карточку, список, метаданные и проверку данных
  фильма `isFilm`, а также общий тип `IFilm`. Здесь нет запросов и состояния приложения.
- `features` содержит действия пользователя. `auth` отвечает за вход,
  регистрацию и выход; `search` — за поиск фильма и его результаты;
  `favorite-movie` — за избранное; `watch-trailer` — за просмотр трейлера.
  Типы полей и схемы входа и регистрации находятся рядом с компонентами `auth`.
- `widgets` собирает самостоятельные блоки интерфейса. `Header` использует
  features авторизации и поиска, `MovieHero` — действия с фильмом,
  `AuthDialog` — формы авторизации. `Footer` находится в `navigation`.
- `App.tsx` собирает общий каркас маршрута из `Header`, `Outlet`, `Footer` и
  `AuthDialog`. Страницы собирают свои `sections/` и общие блоки. Папок
  `components/` внутри страниц нет.

Зависимости направлены сверху вниз: `App` и страницы → widgets → features →
entities → ui-kit. Разные слайсы одного слоя не импортируют друг друга.
Внешний код использует публичный `index.ts` слайса.

Утилита, нужная одному компоненту, размещается рядом с ним. Общая для
нескольких частей приложения предметная логика находится в соответствующей
сущности и экспортируется через её публичный `index.ts`.

Хуки размещаются по владельцу логики: `useFavoriteMovie` находится рядом с
`FavoriteButton`, `useBodyScrollLock` — в `layers/widgets/hooks`, а типизированные Redux-хуки — в
`src/store/hooks.ts`. Хуки запросов `useApiQuery` и `useApiMutation` относятся
к API-инфраструктуре и находятся в `src/api/tanstack/`.

Импортируйте общие элементы через публичные `index.ts`:

```tsx
import { Button, Input } from "@/layers/ui-kit";
import { MovieCard, MovieCardList } from "@/layers/entities/movie";
import { SignOutButton } from "@/layers/features/auth";
import { MovieHero } from "@/layers/widgets/movie-hero";
```

Алиас `@/` указывает на `src/`. SCSS рядом с компонентом импортируется
локальным путём, например `import "./Button.scss"`.

Общие стили и анимации находятся в `src/index.scss`, Sass-переменные и миксины — в `src/_tokens.scss`. Шрифты `Play` загружаются из `src/assets/fonts/` с ранней загрузкой через `index.html`.
