# EdTech Dashboard Demo

Готовый статический demo-dashboard для темы:

- `Digital Literacy & Technology`
- `Цифрлық сауаттылық және технология`

Что внутри:

- логин с ролями `admin` и `participant`
- фиксированный sidebar
- разделы `Dashboard`, `Курсы`, `Практика`, `Аналитика`, `Сертификат`
- 3 обязательных курса:
  - `Digital Literacy`
  - `EdTech Tools`
  - `Blended Learning`
- RU / KZ переключение языка
- админ-контроль доступа и просмотр прогресса участников
- добавление новых участников
- добавление тематических изображений и видео по ссылке

## Демо-аккаунты

- `admin / admin`
- `student1 / 1234`
- `student2 / 1234`

## Запуск

Можно открыть `index.html` напрямую в браузере или поднять простой сервер:

```bash
python3 -m http.server 8000
```

После этого открыть:

```text
http://localhost:8000
```

## Публичная ссылка

Временный публичный tunnel можно поднять одной командой:

```bash
bash start_public_demo.sh
```

Проверить статус:

```bash
bash start_public_demo.sh status
```

Остановить:

```bash
bash start_public_demo.sh stop
```

Важно: ссылки `localhost.run` временные. Если старая ссылка показывает `no tunnel here :(` или `503`, нужно запустить новый tunnel и взять новый URL.

## Примечание

Данные хранятся в `localStorage`, поэтому это готовый frontend-demo без backend.
