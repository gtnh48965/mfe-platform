# Практический прототип микрофронтендов (mfe-practice)

Исходники: [github.com/gtnh48965/mfe-platform](https://github.com/gtnh48965/mfe-platform).

Прототип из оболочки (shell) и трёх удалённых модулей: каталог, корзина, оформление заказа. Сборка — Vite + React + TypeScript, интеграция — Module Federation (@originjs/vite-plugin-federation). В shell интегрирована трассировка OpenTelemetry (создание span по событиям, отображение traceId в UI).

Структура: `shell/`, `catalog/`, `cart/`, `checkout/`, общий пакет `shared/`, CLI генератора в `tooling/mfe-platform/`.

После `git clone` в корне выполните `npm install` (подтянется `concurrently` и локальный CLI из `tooling/mfe-platform`). Каталоги `node_modules/` не коммитятся — см. корневой `.gitignore`.

## Запуск

Из **корня репозитория**:

```bash
npm install
npm run dev
```

Одной командой поднимаются **shell** и все три remote (catalog, cart, checkout) — см. `scripts/dev-all.mjs`.

Откройте http://localhost:4170/ — оболочка подгружает удалённые модули с портов 4171 (catalog), 4172 (cart), 4173 (checkout).

## Сборка

```bash
npm run build
```

## Тесты

В каждом приложении (shell, catalog, cart, checkout) установлены Vitest и React Testing Library. Из корня:

```bash
npm run test
```

Или по отдельности: `npm run test:run --prefix shell`, `npm run test:run --prefix catalog` и т.д.

Если в catalog, cart или checkout появляется ошибка «Cannot find module '@testing-library/dom'», установите зависимость в соответствующем приложении:

```bash
npm install --prefix catalog @testing-library/dom
npm install --prefix cart @testing-library/dom
npm install --prefix checkout @testing-library/dom
```

## Генератор платформы (CLI)

Код CLI — пакет **`mfe-platform-cli`** в каталоге `tooling/mfe-platform` (команда в PATH: **`mfe-platform`**). В корне монорепозитория он подключён как `file:`-зависимость; после `npm install` доступно:

```bash
npm run platform -- create workspace ./generated-workspace --host-name shell --host-port 4180
npm run platform -- add remote ./generated-workspace catalog --port 4181 --title Catalog
```

Порты **4180+** у сгенерированного воркспейса по умолчанию не пересекаются с учебным прототипом (**4170–4173**).

Краткий справочник по командам CLI — в [`tooling/mfe-platform/README.md`](tooling/mfe-platform/README.md).

**Публикация в npm — только пакет `mfe-platform-cli`.** Корень (`mfe-practice`) — **`private`**: это не пакет для реестра, а папка с исходниками. Если вы случайно запускаете `npm pack` **в корне**, вы *не должны* видеть сотни файлов: в `package.json` задано поле `files` (только описание репозитория). Реальный маленький архив для npm собирается **только** из `tooling/mfe-platform`:

```bash
cd tooling/mfe-platform
npm pack --dry-run   # ожидается ~3 файла: index.mjs, README.md, package.json
npm publish
```

Если в корне выполнить `npm pack --dry-run` и в списке снова весь монорепозиторий — проверьте, что вы не в другом каталоге и что сохранён актуальный `package.json` с полем `files`.

**Установка из реестра** (после публикации под именем `mfe-platform-cli`):

```bash
npm install -g mfe-platform-cli
mfe-platform create workspace ./my-app
```

**Сценарий «сразу оболочка + один микрофронт»** (потом `npm install` и `npm run dev` в каталоге воркспейса):

```bash
npm run platform -- create workspace ./generated-workspace --with-remote shop --remote-port 4181 --remote-title "Магазин"
```

Создать пустой workspace (без первого remote) или с параметрами host:

```bash
npm run platform -- create workspace ./generated-workspace --host-name shell --host-port 4180
```

Добавить второй и следующие remote-модули:

```bash
npm run platform -- add remote ./generated-workspace catalog --port 4181 --title Catalog
```

После генерации (в корне воркспейса один раз `npm install` — npm workspaces подтягивают host, `services/*` и `packages/*`):

```bash
cd generated-workspace
npm install
npm run dev
```
