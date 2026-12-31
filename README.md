# Navi

Navi — веб-навигатор по Европе с 3D-городами: машина, пешком и общественный транспорт, живые пробки, торговые центры, метро и достопримечательности. 49 стран, 11 языков.

A web navigator for Europe with 3D cities, public transport, live traffic, malls, metro and sights.

Сайт / Website: https://navi-maps.netlify.app

## Запуск / Run

1. Распакуй `data.zip` рядом с `index.html`, чтобы получилась папка `data`. / Unzip `data.zip` next to `index.html`.
2. Запусти любой статический сервер, например `python3 -m http.server`. / Start any static server.

Пробкам нужен свой ключ TomTom: `<script>window.TRAFFIC_KEY = '...'</script>` перед `</head>`. В репозитории ключа нет. / Live traffic needs your own TomTom key; none is included here.

## Данные и сервисы / Data and services

- Карта и места / Map and places: © OpenStreetMap contributors (ODbL), OpenFreeMap, Wikidata
- Транспорт / Public transport: [Transitous](https://transitous.org/sources)
- Маршруты / Routing: OSRM и Valhalla на серверах FOSSGIS
- Погода / Weather: Open-Meteo
- Города / Cities: Wikipedia (CC BY-SA), Wikidata (CC0)
- Без интернета / Offline: OpenFreeMap, свой маршрутизатор в offline.js / own router in offline.js
- Пробки / Traffic: TomTom
- Карта на странице / Map library: MapLibre GL JS (BSD-3-Clause)

## Связь / Contact

Нашёл ошибку? Напиши во вкладке Issues. / Please open an issue.

## Лицензия / License

Код / Code: AGPL-3.0. Данные / Data: ODbL 1.0.
