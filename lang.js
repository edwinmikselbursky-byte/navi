// Языки приложения. Строка: русский|be|uk|pl|en|de|fr|es|it|lt|tr
const LANGS = [["ru","Русский"],["be","Беларуская"],["uk","Українська"],["pl","Polski"],["en","English"],["de","Deutsch"],["fr","Français"],["es","Español"],["it","Italiano"],["lt","Lietuvių"],["tr","Türkçe"]];
let lang = 'ru';
try { const l = localStorage.getItem('nav-lang'); if (LANGS.some(x => x[0] === l)) lang = l; } catch (err) { /* нет доступа */ }
const WORDS = new Map(`Навигатор|Навігатар|Навігатор|Nawigator|Navigator|Navigator|Navigateur|Navegador|Navigatore|Navigatorius|Navigasyon
Адрес, место или магазин|Адрас, месца або крама|Адреса, місце або магазин|Adres, miejsce lub sklep|Address, place or shop|Adresse, Ort oder Geschäft|Adresse, lieu ou magasin|Dirección, lugar o tienda|Indirizzo, luogo o negozio|Adresas, vieta ar parduotuvė|Adres, yer veya mağaza
Куда едем?|Куды едзем?|Куди їдемо?|Dokąd jedziemy?|Where to?|Wohin?|On va où ?|¿Adónde vamos?|Dove andiamo?|Kur važiuojame?|Nereye?
Найти|Знайсці|Знайти|Szukaj|Search|Suchen|Chercher|Buscar|Cerca|Ieškoti|Ara
Варшава|Варшава|Варшава|Warszawa|Warsaw|Warschau|Varsovie|Varsovia|Varsavia|Varšuva|Varşova
Минск|Мінск|Мінськ|Mińsk|Minsk|Minsk|Minsk|Minsk|Minsk|Minskas|Minsk
Дом|Дом|Дім|Dom|Home|Zuhause|Maison|Casa|Casa|Namai|Ev
Работа|Праца|Робота|Praca|Work|Arbeit|Travail|Trabajo|Lavoro|Darbas|İş
Загружаю карту…|Загружаю карту…|Завантажую карту…|Ładuję mapę…|Loading map…|Karte wird geladen…|Chargement de la carte…|Cargando el mapa…|Carico la mappa…|Įkeliamas žemėlapis…|Harita yükleniyor…
Свернуть или развернуть карточку|Згарнуць або разгарнуць картку|Згорнути або розгорнути картку|Zwiń lub rozwiń kartę|Collapse or expand card|Karte ein- oder ausklappen|Réduire ou agrandir la fiche|Contraer o ampliar la ficha|Comprimi o espandi la scheda|Suskleisti arba išskleisti kortelę|Kartı daralt veya genişlet
Транспорт|Транспарт|Транспорт|Transport|Transit|Bus & Bahn|Transports|Transporte|Mezzi|Transportas|Toplu
Пешком|Пешшу|Пішки|Pieszo|Walk|Zu Fuß|À pied|A pie|A piedi|Pėsčiomis|Yürü
Машина|Машына|Авто|Auto|Car|Auto|Voiture|Coche|Auto|Automobilis|Araba
Ближайшие рейсы|Бліжэйшыя рэйсы|Найближчі рейси|Najbliższe odjazdy|Next departures|Nächste Abfahrten|Prochains départs|Próximas salidas|Prossime partenze|Artimiausi reisai|Sıradaki seferler
Поехали|Паехалі|Поїхали|Jedziemy|Go|Los|C’est parti|Vamos|Partiamo|Važiuojam|Başla
Убрать маршрут|Прыбраць маршрут|Прибрати маршрут|Usuń trasę|Clear route|Route entfernen|Effacer l’itinéraire|Quitar la ruta|Rimuovi percorso|Pašalinti maršrutą|Rotayı kaldır
Показать весь маршрут|Паказаць увесь маршрут|Показати весь маршрут|Pokaż całą trasę|Show whole route|Ganze Route zeigen|Voir tout l’itinéraire|Ver toda la ruta|Mostra tutto il percorso|Rodyti visą maršrutą|Tüm rotayı göster
Голос|Голас|Голос|Głos|Voice|Stimme|Voix|Voz|Voce|Balsas|Ses
Стоп|Стоп|Стоп|Stop|Stop|Stopp|Stop|Parar|Stop|Stop|Dur
Закрыть список|Закрыць спіс|Закрити список|Zamknij listę|Close list|Liste schließen|Fermer la liste|Cerrar la lista|Chiudi elenco|Uždaryti sąrašą|Listeyi kapat
Найти магазин|Знайсці краму|Знайти магазин|Znajdź sklep|Find a shop|Geschäft suchen|Chercher un magasin|Buscar tienda|Cerca un negozio|Rasti parduotuvę|Mağaza ara
Найти магазин в этом торговом центре|Знайсці краму ў гэтым гандлёвым цэнтры|Знайти магазин у цьому торговому центрі|Znajdź sklep w tej galerii|Find a shop in this mall|Geschäft in diesem Einkaufszentrum suchen|Chercher un magasin dans ce centre|Buscar tienda en este centro comercial|Cerca un negozio in questo centro|Rasti parduotuvę šiame prekybos centre|Bu AVM’de mağaza ara
Название, например «Арсений»|Назва, напрыклад «Арсеній»|Назва, наприклад «Арсеній»|Nazwa, np. „Adam”|Name, e.g. “Alex”|Name, z. B. „Alex“|Nom, p. ex. « Alex »|Nombre, p. ej. «Álex»|Nome, es. «Alex»|Pavadinimas, pvz., „Jonas“|Ad, örn. “Ali”
Название места|Назва месца|Назва місця|Nazwa miejsca|Place name|Name des Ortes|Nom du lieu|Nombre del lugar|Nome del luogo|Vietos pavadinimas|Yer adı
Заметка: подъезд, этаж, код|Нататка: пад’езд, паверх, код|Нотатка: під’їзд, поверх, код|Notatka: klatka, piętro, kod|Note: entrance, floor, code|Notiz: Eingang, Etage, Code|Note : entrée, étage, code|Nota: portal, piso, código|Nota: ingresso, piano, codice|Pastaba: laiptinė, aukštas, kodas|Not: giriş, kat, kod
Заметка|Нататка|Нотатка|Notatka|Note|Notiz|Note|Nota|Nota|Pastaba|Not
Сохранить место|Захаваць месца|Зберегти місце|Zapisz miejsce|Save place|Ort speichern|Enregistrer le lieu|Guardar lugar|Salva luogo|Išsaugoti vietą|Yeri kaydet
Мои места|Мае месцы|Мої місця|Moje miejsca|My places|Meine Orte|Mes lieux|Mis lugares|I miei luoghi|Mano vietos|Yerlerim
Переключить на плоскую карту|Уключыць плоскую карту|Увімкнути пласку карту|Przełącz na płaską mapę|Switch to flat map|Zur flachen Karte|Passer à la carte plate|Cambiar a mapa plano|Passa alla mappa piatta|Perjungti į plokščią žemėlapį|Düz haritaya geç
Переключить на объёмную карту|Уключыць аб’ёмную карту|Увімкнути об’ємну карту|Przełącz na mapę 3D|Switch to 3D map|Zur 3D-Karte|Passer à la carte 3D|Cambiar a mapa 3D|Passa alla mappa 3D|Perjungti į 3D žemėlapį|3B haritaya geç
Показать, где я|Паказаць, дзе я|Показати, де я|Pokaż, gdzie jestem|Show where I am|Zeigen, wo ich bin|Montrer où je suis|Mostrar dónde estoy|Mostra dove sono|Rodyti, kur aš|Neredeyim
В Варшаве ничего не нашлось. Попробуй название по-польски.|У Варшаве нічога не знайшлося. Паспрабуй назву па-польску.|У Варшаві нічого не знайшлося. Спробуй назву польською.|W Warszawie nic nie znaleziono.|Nothing found in Warsaw. Try the Polish name.|In Warschau nichts gefunden. Versuch den polnischen Namen.|Rien trouvé à Varsovie. Essaie le nom polonais.|No se encontró nada en Varsovia. Prueba el nombre en polaco.|Nessun risultato a Varsavia. Prova il nome polacco.|Varšuvoje nieko nerasta. Pabandyk lenkišką pavadinimą.|Varşova’da bulunamadı. Lehçe adını dene.
В Минске ничего не нашлось.|У Мінску нічога не знайшлося.|У Мінську нічого не знайшлося.|W Mińsku nic nie znaleziono. Spróbuj po rosyjsku.|Nothing found in Minsk. Try the Russian name.|In Minsk nichts gefunden. Versuch den russischen Namen.|Rien trouvé à Minsk. Essaie le nom russe.|No se encontró nada en Minsk. Prueba el nombre en ruso.|Nessun risultato a Minsk. Prova il nome russo.|Minske nieko nerasta. Pabandyk rusišką pavadinimą.|Minsk’te bulunamadı. Rusça adını dene.
Карта не загрузилась. Проверь интернет и обнови страницу.|Карта не загрузілася. Правер інтэрнэт і абнаві старонку.|Карта не завантажилася. Перевір інтернет і онови сторінку.|Mapa się nie załadowała. Sprawdź internet i odśwież stronę.|The map didn’t load. Check your connection and refresh.|Karte nicht geladen. Prüfe das Internet und lade neu.|La carte n’a pas chargé. Vérifie ta connexion et actualise.|El mapa no se cargó. Revisa internet y actualiza.|La mappa non si è caricata. Controlla internet e ricarica.|Žemėlapis neįsikėlė. Patikrink internetą ir atnaujink puslapį.|Harita yüklenmedi. İnterneti kontrol edip yenile.
м|м|м|m|m|m|m|m|m|m|m
км|км|км|km|km|km|km|km|km|km|km
мин|хв|хв|min|min|Min|min|min|min|min|dk
ч|г|год|h|h|Std|h|h|h|val.|sa
км/ч|км/г|км/год|km/h|km/h|km/h|km/h|km/h|km/h|km/h|km/sa
Открыть мои места|Адкрыць мае месцы|Відкрити мої місця|Otwórz moje miejsca|Open my places|Meine Orte öffnen|Ouvrir mes lieux|Abrir mis lugares|Apri i miei luoghi|Atverti mano vietas|Yerlerimi aç
Сохранить в мои места|Захаваць у мае месцы|Зберегти в мої місця|Zapisz w moich miejscach|Save to my places|In meinen Orten speichern|Enregistrer dans mes lieux|Guardar en mis lugares|Salva nei miei luoghi|Išsaugoti mano vietose|Yerlerime kaydet
Магазины и поиск|Крамы і пошук|Магазини та пошук|Sklepy i szukanie|Shops and search|Geschäfte und Suche|Magasins et recherche|Tiendas y búsqueda|Negozi e ricerca|Parduotuvės ir paieška|Mağazalar ve arama
Жду твоё место, чтобы построить маршрут. Разреши геолокацию.|Чакаю тваё месца, каб пабудаваць маршрут. Дазволь геалакацыю.|Чекаю на твоє місце, щоб побудувати маршрут. Дозволь геолокацію.|Czekam na Twoją lokalizację, żeby wyznaczyć trasę. Zezwól na lokalizację.|Waiting for your location to build the route. Allow location access.|Warte auf deinen Standort für die Route. Erlaube den Standortzugriff.|J’attends ta position pour calculer l’itinéraire. Autorise la localisation.|Espero tu ubicación para crear la ruta. Permite la ubicación.|Aspetto la tua posizione per il percorso. Consenti la localizzazione.|Laukiu tavo vietos maršrutui sudaryti. Leisk nustatyti vietą.|Rota için konumunu bekliyorum. Konum izni ver.
без учёта пробок|без уліку затораў|без урахування заторів|bez uwzględnienia korków|not counting traffic|ohne Stau|hors trafic|sin contar el tráfico|senza traffico|be spūsčių|trafik hariç
Время без учёта пробок|Час без уліку затораў|Час без урахування заторів|Czas bez uwzględnienia korków|Time without traffic|Zeit ohne Stau|Durée hors trafic|Tiempo sin tráfico|Tempo senza traffico|Laikas be spūsčių|Trafik hariç süre
Трамвай|Трамвай|Трамвай|Tramwaj|Tram|Straßenbahn|Tram|Tranvía|Tram|Tramvajus|Tramvay
Автобус|Аўтобус|Автобус|Autobus|Bus|Bus|Bus|Autobús|Autobus|Autobusas|Otobüs
Метро|Метро|Метро|Metro|Metro|U-Bahn|Métro|Metro|Metro|Metro|Metro
Паром|Паром|Пором|Prom|Ferry|Fähre|Ferry|Ferri|Traghetto|Keltas|Feribot
Троллейбус|Тралейбус|Тролейбус|Trolejbus|Trolleybus|O-Bus|Trolleybus|Trolebús|Filobus|Troleibusas|Troleybüs
Поезд|Цягнік|Потяг|Pociąg|Train|Zug|Train|Tren|Treno|Traukinys|Tren
{0} ост.|{0} прып.|{0} зуп.|{0} przyst.|stops: {0}|{0} Halt.|arrêts : {0}|paradas: {0}|fermate: {0}|{0} stot.|{0} durak
На транспорте сейчас ничего не нашлось. Попробуй пешком или на машине.|На транспарце зараз нічога не знайшлося. Паспрабуй пешшу або на машыне.|Транспортом зараз нічого не знайшлося. Спробуй пішки або машиною.|Teraz brak połączeń. Spróbuj pieszo lub autem.|No transit right now. Try walking or driving.|Gerade keine Verbindung. Versuch es zu Fuß oder mit dem Auto.|Aucun transport pour l’instant. Essaie à pied ou en voiture.|Ahora no hay transporte. Prueba a pie o en coche.|Nessun mezzo adesso. Prova a piedi o in auto.|Dabar transporto nėra. Bandyk pėsčiomis ar automobiliu.|Şu an toplu taşıma yok. Yürümeyi veya arabayı dene.
{0}, к {1}|{0}, да {1}|{0}, до {1}|{0}, na {1}|{0}, by {1}|{0}, an {1}|{0}, à {1}|{0}, a las {1}|{0}, alle {1}|{0}, iki {1}|{0}, varış {1}
Выходи сейчас|Выходзь зараз|Виходь зараз|Wyjdź teraz|Leave now|Jetzt losgehen|Pars maintenant|Sal ahora|Parti ora|Išeik dabar|Şimdi çık
Выйти в {0}|Выйсці ў {0}|Вийти о {0}|Wyjdź o {0}|Leave at {0}|Losgehen um {0}|Partir à {0}|Salir a las {0}|Parti alle {0}|Išeiti {0}|{0}’de çık
Выйти в {0}, через {1} мин|Выйсці ў {0}, праз {1} хв|Вийти о {0}, через {1} хв|Wyjdź o {0}, za {1} min|Leave at {0}, in {1} min|Losgehen um {0}, in {1} Min|Partir à {0}, dans {1} min|Salir a las {0}, en {1} min|Parti alle {0}, tra {1} min|Išeiti {0}, po {1} min|{1} dk sonra çık ({0})
Пешком {0} до цели|Пешшу {0} да мэты|Пішки {0} до цілі|Pieszo {0} do celu|Walk {0} to the destination|{0} zu Fuß bis zum Ziel|{0} à pied jusqu’à l’arrivée|A pie {0} hasta el destino|A piedi {0} fino a destinazione|Pėsčiomis {0} iki tikslo|Hedefe {0} yürü
Пешком {0} до «{1}»|Пешшу {0} да «{1}»|Пішки {0} до «{1}»|Pieszo {0} do „{1}”|Walk {0} to {1}|{0} zu Fuß bis „{1}“|{0} à pied jusqu’à « {1} »|A pie {0} hasta «{1}»|A piedi {0} fino a «{1}»|Pėsčiomis {0} iki „{1}“|{1} durağına {0} yürü
{0} в сторону {1}, {2}, выйти в {3} на «{4}»|{0} у бок {1}, {2}, выйсці ў {3} на «{4}»|{0} у напрямку {1}, {2}, вийти о {3} на «{4}»|{0} w kierunku {1}, {2}, wysiądź o {3}: „{4}”|{0} towards {1}, {2}, get off at {3}: {4}|{0} Richtung {1}, {2}, Ausstieg {3}: „{4}“|{0} direction {1}, {2}, descendre à {3} : « {4} »|{0} hacia {1}, {2}, bajar a las {3}: «{4}»|{0} direzione {1}, {2}, scendi alle {3}: «{4}»|{0} kryptimi {1}, {2}, išlipti {3}: „{4}“|{0}, {1} yönü, {2}, iniş {3}: {4}
через {0}|праз {0}|через {0}|przez {0}|via {0}|über {0}|via {0}|por {0}|via {0}|per {0}|{0} üzerinden
Другой путь|Іншы шлях|Інший шлях|Inna trasa|Another route|Andere Route|Autre itinéraire|Otra ruta|Altro percorso|Kitas kelias|Başka yol
Лучший путь|Лепшы шлях|Найкращий шлях|Najlepsza trasa|Best route|Beste Route|Meilleur itinéraire|Mejor ruta|Percorso migliore|Geriausias kelias|En iyi yol
Тересполь|Тэрэспаль|Тересполь|Terespol|Terespol|Terespol|Terespol|Terespol|Terespol|Terespol|Terespol
Брест|Брэст|Берестя|Brześć|Brest|Brest|Brest|Brest|Brest|Brestas|Brest
Бобровники|Баброўнікі|Бобровники|Bobrowniki|Bobrowniki|Bobrowniki|Bobrowniki|Bobrowniki|Bobrowniki|Bobrowniki|Bobrowniki
Берестовица|Бераставіца|Берестовиця|Brzostowica|Berestovitsa|Berestowiza|Berestovitsa|Berestovitsa|Berestovitsa|Berestovica|Berestovitsa
Кузница|Кузніца|Кузниця|Kuźnica|Kuźnica|Kuźnica|Kuźnica|Kuźnica|Kuźnica|Kuźnica|Kuźnica
Брузги|Брузгі|Брузги|Bruzgi|Bruzgi|Brusgi|Bruzgi|Bruzgi|Bruzgi|Bruzgi|Bruzgi
Я|Я|Я|Ja|Me|Ich|Moi|Yo|Io|Aš|Ben
Граница сегодня: нет данных|Мяжа сёння: няма даных|Кордон сьогодні: немає даних|Granica dziś: brak danych|Border today: no data|Grenze heute: keine Daten|Frontière aujourd’hui : pas de données|Frontera hoy: sin datos|Confine oggi: nessun dato|Siena šiandien: nėra duomenų|Sınır bugün: veri yok
Граница сегодня: очередь {0}|Мяжа сёння: чарга {0}|Кордон сьогодні: черга {0}|Granica dziś: kolejka {0}|Border today: {0} queue|Grenze heute: {0} Wartezeit|Frontière aujourd’hui : {0} d’attente|Frontera hoy: cola de {0}|Confine oggi: coda di {0}|Siena šiandien: eilė {0}|Sınır bugün: {0} kuyruk
Граница сегодня: без очереди|Мяжа сёння: без чаргі|Кордон сьогодні: без черги|Granica dziś: bez kolejki|Border today: no queue|Grenze heute: keine Schlange|Frontière aujourd’hui : pas d’attente|Frontera hoy: sin cola|Confine oggi: nessuna coda|Siena šiandien: be eilės|Sınır bugün: kuyruk yok
Туда|Туды|Туди|Tam|There|Hin|Aller|Ida|Andata|Ten|Gidiş
Обратно|Назад|Назад|Z powrotem|Back|Zurück|Retour|Vuelta|Ritorno|Atgal|Dönüş
{0} км, без времени на границе|{0} км, без часу на мяжы|{0} км, без часу на кордоні|{0} km, bez czasu na granicy|{0} km, border time not included|{0} km, ohne Grenzzeit|{0} km, sans le temps à la frontière|{0} km, sin el tiempo en la frontera|{0} km, senza il tempo al confine|{0} km, be laiko pasienyje|{0} km, sınır süresi hariç
{0} км, дорога и очередь|{0} км, дарога і чарга|{0} км, дорога і черга|{0} km, droga i kolejka|{0} km, driving and queue|{0} km, Fahrt und Warteschlange|{0} km, route et attente|{0} km, viaje y cola|{0} km, viaggio e coda|{0} km, kelias ir eilė|{0} km, yol ve kuyruk
Очередь на выезде|Чарга на выездзе|Черга на виїзді|Kolejka do wyjazdu|Exit queue|Schlange bei Ausreise|Attente à la sortie|Cola de salida|Coda in uscita|Išvykimo eilė|Çıkış kuyruğu
Справа дорога и очередь. Проверка на границе обычно добавляет ещё 2–4 часа, перед праздниками больше.|Справа дарога і чарга. Праверка на мяжы звычайна дадае яшчэ 2–4 гадзіны, перад святамі больш.|Праворуч дорога і черга. Перевірка на кордоні зазвичай додає ще 2–4 години, перед святами більше.|Po prawej droga i kolejka. Kontrola na granicy zwykle dodaje jeszcze 2–4 godziny, przed świętami więcej.|On the right: driving and queue. Border checks usually add another 2–4 hours, more before holidays.|Rechts: Fahrt und Schlange. Die Kontrolle dauert meist weitere 2–4 Stunden, vor Feiertagen länger.|À droite : route et attente. Le contrôle ajoute souvent 2 à 4 heures, plus avant les fêtes.|A la derecha: viaje y cola. El control suele añadir 2–4 horas, más antes de festivos.|A destra: viaggio e coda. I controlli aggiungono di solito 2–4 ore, di più prima delle feste.|Dešinėje kelias ir eilė. Patikra paprastai trunka dar 2–4 valandas, prieš šventes ilgiau.|Sağda: yol ve kuyruk. Sınır kontrolü genelde 2–4 saat ekler, bayram öncesi daha fazla.
Справа только дорога, без границы и пробок.|Справа толькі дарога, без мяжы і затораў.|Праворуч лише дорога, без кордону і заторів.|Po prawej tylko droga, bez granicy i korków.|On the right: driving only, no border or traffic.|Rechts nur die Fahrt, ohne Grenze und Stau.|À droite : route seule, sans frontière ni trafic.|A la derecha: solo el viaje, sin frontera ni tráfico.|A destra: solo il viaggio, senza confine né traffico.|Dešinėje tik kelias, be sienos ir spūsčių.|Sağda: sadece yol, sınır ve trafik hariç.
Отсюда {0}. Маршрут построю, когда будешь в этом городе. Или выбери «Машина».|Адсюль {0}. Маршрут пабудую, калі будзеш у гэтым горадзе. Або выберы «Машына».|Звідси {0}. Маршрут побудую, коли будеш у цьому місті. Або обери «Авто».|Stąd {0}. Trasę wyznaczę, gdy będziesz w tym mieście. Albo wybierz „Auto”.|{0} from here. I’ll build the route when you’re in that city, or choose Car.|{0} von hier. Die Route kommt, wenn du in der Stadt bist. Oder wähle „Auto“.|À {0} d’ici. Je calculerai l’itinéraire dans cette ville, ou choisis « Voiture ».|A {0} de aquí. Haré la ruta cuando estés en esa ciudad, o elige «Coche».|A {0} da qui. Calcolerò il percorso quando sarai in città, o scegli «Auto».|{0} iš čia. Maršrutą sudarysiu, kai būsi tame mieste. Arba rinkis „Automobilis“.|Buradan {0}. Rotayı o şehirdeyken çizerim ya da “Araba”yı seç.
Строю маршрут…|Будую маршрут…|Будую маршрут…|Wyznaczam trasę…|Building route…|Route wird berechnet…|Calcul de l’itinéraire…|Creando la ruta…|Calcolo il percorso…|Sudaromas maršrutas…|Rota çiziliyor…
Сравниваю переходы через границу…|Параўноўваю пераходы праз мяжу…|Порівнюю переходи через кордон…|Porównuję przejścia graniczne…|Comparing border crossings…|Grenzübergänge werden verglichen…|Comparaison des postes-frontière…|Comparando pasos fronterizos…|Confronto i valichi…|Lyginami pasienio punktai…|Sınır kapıları karşılaştırılıyor…
Не получилось построить маршрут. До цели {0} по прямой.|Не атрымалася пабудаваць маршрут. Да мэты {0} па прамой.|Не вдалося побудувати маршрут. До цілі {0} по прямій.|Nie udało się wyznaczyć trasy. Do celu {0} w linii prostej.|Couldn’t build a route. {0} in a straight line.|Keine Route gefunden. Luftlinie {0}.|Itinéraire impossible. {0} à vol d’oiseau.|No se pudo crear la ruta. {0} en línea recta.|Percorso non trovato. {0} in linea d’aria.|Nepavyko sudaryti maršruto. Iki tikslo {0} tiesiai.|Rota çizilemedi. Kuş uçuşu {0}.
Ты здесь|Ты тут|Ти тут|Jesteś tu|You are here|Du bist hier|Tu es ici|Estás aquí|Sei qui|Tu čia|Buradasın
Нет доступа к геолокации. Разреши её для этого сайта в настройках браузера.|Няма доступу да геалакацыі. Дазволь яе для гэтага сайта ў наладах браўзера.|Немає доступу до геолокації. Дозволь її для цього сайту в налаштуваннях браузера.|Brak dostępu do lokalizacji. Zezwól na nią w ustawieniach przeglądarki.|No location access. Allow it for this site in your browser settings.|Kein Standortzugriff. Erlaube ihn in den Browsereinstellungen.|Pas d’accès à la position. Autorise-la dans les réglages du navigateur.|Sin acceso a la ubicación. Permítela en los ajustes del navegador.|Nessun accesso alla posizione. Consentila nelle impostazioni del browser.|Nėra prieigos prie vietos. Leisk ją naršyklės nustatymuose.|Konum erişimi yok. Tarayıcı ayarlarından izin ver.
Пока не могу определить, где ты. Пробую дальше.|Пакуль не магу вызначыць, дзе ты. Спрабую далей.|Поки не можу визначити, де ти. Пробую далі.|Na razie nie wiem, gdzie jesteś. Próbuję dalej.|Can’t find you yet. Still trying.|Ich finde dich noch nicht. Ich versuche es weiter.|Je ne te trouve pas encore. Je continue.|Aún no te encuentro. Sigo intentando.|Non ti trovo ancora. Continuo a provare.|Dar nerandu tavęs. Bandau toliau.|Henüz bulamadım. Denemeye devam ediyorum.
Этот браузер не умеет определять место.|Гэты браўзер не ўмее вызначаць месца.|Цей браузер не вміє визначати місце.|Ta przeglądarka nie obsługuje lokalizacji.|This browser can’t detect location.|Dieser Browser kann den Standort nicht bestimmen.|Ce navigateur ne gère pas la localisation.|Este navegador no detecta la ubicación.|Questo browser non rileva la posizione.|Ši naršyklė nenustato vietos.|Bu tarayıcı konum bulamıyor.
Ищу, где ты…|Шукаю, дзе ты…|Шукаю, де ти…|Szukam, gdzie jesteś…|Finding you…|Ich suche dich…|Je te cherche…|Buscándote…|Ti sto cercando…|Ieškau tavęs…|Konumun aranıyor…
Метро {0}|Метро {0}|Метро {0}|Metro {0}|Metro {0}|U-Bahn {0}|Métro {0}|Metro {0}|Metro {0}|Metro {0}|Metro {0}
скоро|хутка|скоро|wkrótce|soon|bald|bientôt|pronto|presto|netrukus|yakında
Остановка {0}|Прыпынак {0}|Зупинка {0}|Przystanek {0}|Stop {0}|Haltestelle {0}|Arrêt {0}|Parada {0}|Fermata {0}|Stotelė {0}|{0} durağı
Остановка|Прыпынак|Зупинка|Przystanek|Stop|Haltestelle|Arrêt|Parada|Fermata|Stotelė|Durak
Точка на карте|Пункт на карце|Точка на карті|Punkt na mapie|Point on map|Punkt auf der Karte|Point sur la carte|Punto en el mapa|Punto sulla mappa|Taškas žemėlapyje|Haritadaki nokta
Прибытие|Прыбыццё|Прибуття|Cel podróży|Arrive|Ankunft|Arrivée|Llegada|Arrivo|Atvykimas|Varış
На круговом|На кругавым|На круговому|Rondo|Roundabout|Kreisverkehr|Au rond-point|En la rotonda|Alla rotonda|Žiedinė sankryža|Dönel kavşak
На круговом, съезд {0}|На кругавым, з’езд {0}|На круговому, з’їзд {0}|Na rondzie zjazd {0}|At the roundabout, exit {0}|Im Kreisverkehr, Ausfahrt {0}|Au rond-point, sortie {0}|En la rotonda, salida {0}|Alla rotonda, uscita {0}|Žiede {0} išvažiavimas|Dönel kavşakta {0}. çıkış
Развернись|Развярніся|Розвернись|Zawróć|Make a U-turn|Bitte wenden|Fais demi-tour|Da la vuelta|Fai inversione|Apsisuk|Geri dön
Держись правее|Трымайся правей|Тримайся правіше|Trzymaj się prawej|Keep right|Rechts halten|Serre à droite|Mantente a la derecha|Tieni la destra|Laikykis dešinės|Sağda kal
Держись левее|Трымайся лявей|Тримайся лівіше|Trzymaj się lewej|Keep left|Links halten|Serre à gauche|Mantente a la izquierda|Tieni la sinistra|Laikykis kairės|Solda kal
Поверни направо|Павярні направа|Поверни праворуч|Skręć w prawo|Turn right|Rechts abbiegen|Tourne à droite|Gira a la derecha|Gira a destra|Suk dešinėn|Sağa dön
Поверни налево|Павярні налева|Поверни ліворуч|Skręć w lewo|Turn left|Links abbiegen|Tourne à gauche|Gira a la izquierda|Gira a sinistra|Suk kairėn|Sola dön
Прямо|Прама|Прямо|Prosto|Straight ahead|Geradeaus|Tout droit|Todo recto|Dritto|Tiesiai|Düz git
Маршрут перестроен|Маршрут перабудаваны|Маршрут перебудовано|Nowa trasa|Route updated|Neue Route|Itinéraire recalculé|Ruta actualizada|Percorso ricalcolato|Maršrutas atnaujintas|Rota yenilendi
Нет связи, пробую ещё раз…|Няма сувязі, спрабую яшчэ раз…|Немає зв’язку, пробую ще раз…|Brak połączenia, próbuję ponownie…|No connection, trying again…|Keine Verbindung, neuer Versuch…|Pas de connexion, nouvel essai…|Sin conexión, reintentando…|Nessuna connessione, riprovo…|Nėra ryšio, bandau dar kartą…|Bağlantı yok, tekrar deniyorum…
Новый маршрут|Новы маршрут|Новий маршрут|Nowa trasa|New route|Neue Route|Nouvel itinéraire|Nueva ruta|Nuovo percorso|Naujas maršrutas|Yeni rota
Перестраиваю…|Перабудоўваю…|Перебудовую…|Przeliczam…|Recalculating…|Wird neu berechnet…|Recalcul…|Recalculando…|Ricalcolo…|Perskaičiuojama…|Yeniden hesaplanıyor…
Сейчас|Зараз|Зараз|Teraz|Now|Jetzt|Maintenant|Ahora|Ora|Dabar|Şimdi
До начала маршрута|Да пачатку маршруту|До початку маршруту|Do początku trasy|To the start of the route|Bis zum Start der Route|Jusqu’au départ|Hasta el inicio de la ruta|All’inizio del percorso|Iki maršruto pradžios|Rotanın başına
Выезжай к синей линии|Выязджай да сіняй лініі|Виїжджай до синьої лінії|Jedź do niebieskiej linii|Drive to the blue line|Fahr zur blauen Linie|Rejoins la ligne bleue|Ve hasta la línea azul|Raggiungi la linea blu|Važiuok prie mėlynos linijos|Mavi çizgiye sür
Иди к синей линии|Ідзі да сіняй лініі|Іди до синьої лінії|Idź do niebieskiej linii|Walk to the blue line|Geh zur blauen Linie|Marche vers la ligne bleue|Camina hasta la línea azul|Cammina verso la linea blu|Eik prie mėlynos linijos|Mavi çizgiye yürü
Затем: {0}|Потым: {0}|Потім: {0}|Potem: {0}|Then: {0}|Dann: {0}|Puis : {0}|Luego: {0}|Poi: {0}|Tada: {0}|Sonra: {0}
прибытие|прыбыццё|прибуття|na miejscu|arrival|Ankunft|arrivée|llegada|arrivo|atvykimas|varış
в пути|у дарозе|в дорозі|w drodze|on the way|unterwegs|de route|de viaje|di viaggio|kelyje|yolda
Ты на месте|Ты на месцы|Ти на місці|Jesteś na miejscu|You have arrived|Du bist da|Tu es arrivé|Has llegado|Sei arrivato|Tu vietoje|Vardın
{0}, затем {1}|{0}, потым {1}|{0}, потім {1}|{0}, potem {1}|{0}, then {1}|{0}, dann {1}|{0}, puis {1}|{0}, luego {1}|{0}, poi {1}|{0}, tada {1}|{0}, sonra {1}
Через {0} метров {1}|Праз {0} метраў {1}|Через {0} метрів {1}|Za {0} metrów {1}|In {0} metres, {1}|In {0} Metern {1}|Dans {0} mètres, {1}|En {0} metros, {1}|Tra {0} metri, {1}|Po {0} metrų {1}|{0} metre sonra {1}
Где твой дом?|Дзе твой дом?|Де твій дім?|Gdzie jest Twój dom?|Where is your home?|Wo ist dein Zuhause?|Où est ta maison ?|¿Dónde está tu casa?|Dov’è casa tua?|Kur tavo namai?|Evin nerede?
Это мой дом|Гэта мой дом|Це мій дім|To mój dom|This is my home|Das ist mein Zuhause|C’est ma maison|Esta es mi casa|Questa è casa mia|Tai mano namai|Burası evim
Я сейчас дома|Я зараз дома|Я зараз удома|Jestem teraz w domu|I’m home now|Ich bin gerade zu Hause|Je suis chez moi|Estoy en casa|Sono a casa ora|Aš dabar namie|Şu an evdeyim
Где твоя работа?|Дзе твая праца?|Де твоя робота?|Gdzie jest Twoja praca?|Where is your work?|Wo ist deine Arbeit?|Où est ton travail ?|¿Dónde está tu trabajo?|Dov’è il tuo lavoro?|Kur tavo darbas?|İşin nerede?
Это моя работа|Гэта мая праца|Це моя робота|To moja praca|This is my work|Das ist meine Arbeit|C’est mon travail|Este es mi trabajo|Questo è il mio lavoro|Tai mano darbas|Burası işim
Я сейчас на работе|Я зараз на працы|Я зараз на роботі|Jestem teraz w pracy|I’m at work now|Ich bin gerade bei der Arbeit|Je suis au travail|Estoy en el trabajo|Sono al lavoro ora|Aš dabar darbe|Şu an işteyim
Найди адрес сверху или нажми на карту.|Знайдзі адрас зверху або націсні на карту.|Знайди адресу зверху або натисни на карту.|Znajdź adres u góry lub dotknij mapy.|Find the address above or tap the map.|Such oben die Adresse oder tippe auf die Karte.|Cherche l’adresse en haut ou touche la carte.|Busca la dirección arriba o toca el mapa.|Cerca l’indirizzo in alto o tocca la mappa.|Surask adresą viršuje arba paliesk žemėlapį.|Yukarıdan adresi bul veya haritaya dokun.
Отмена|Адмена|Скасувати|Anuluj|Cancel|Abbrechen|Annuler|Cancelar|Annulla|Atšaukti|İptal
Сохранено на этом телефоне. Нажми кнопку сверху, и построю маршрут.|Захавана на гэтым тэлефоне. Націсні кнопку зверху, і пабудую маршрут.|Збережено на цьому телефоні. Натисни кнопку зверху, і побудую маршрут.|Zapisano na tym telefonie. Dotknij przycisku u góry, a wyznaczę trasę.|Saved on this phone. Tap the button above for a route.|Auf diesem Handy gespeichert. Tippe oben auf den Knopf für die Route.|Enregistré sur ce téléphone. Touche le bouton en haut pour l’itinéraire.|Guardado en este teléfono. Toca el botón de arriba para la ruta.|Salvato su questo telefono. Tocca il pulsante in alto per il percorso.|Išsaugota šiame telefone. Paliesk mygtuką viršuje maršrutui.|Bu telefona kaydedildi. Rota için yukarıdaki düğmeye dokun.
Браузер не дал сохранить место: оно пропадёт, когда закроешь страницу.|Браўзер не даў захаваць месца: яно прападзе, калі закрыеш старонку.|Браузер не дав зберегти місце: воно зникне, коли закриєш сторінку.|Przeglądarka nie pozwoliła zapisać: miejsce zniknie po zamknięciu strony.|The browser blocked saving: the place will be lost when you close the page.|Der Browser hat das Speichern blockiert: Der Ort geht beim Schließen verloren.|Le navigateur a bloqué l’enregistrement : le lieu sera perdu à la fermeture.|El navegador no dejó guardar: se perderá al cerrar la página.|Il browser ha bloccato il salvataggio: il luogo andrà perso alla chiusura.|Naršyklė neleido išsaugoti: vieta dings uždarius puslapį.|Tarayıcı kaydetmedi: sayfayı kapatınca yer silinecek.
Изменить место|Змяніць месца|Змінити місце|Zmień miejsce|Edit place|Ort ändern|Modifier le lieu|Editar lugar|Modifica luogo|Keisti vietą|Yeri düzenle
Как назвать?|Як назваць?|Як назвати?|Jak nazwać?|What to call it?|Wie soll er heißen?|Quel nom ?|¿Qué nombre?|Che nome?|Kaip pavadinti?|Adı ne olsun?
Видны только тебе, на этом телефоне или компьютере.|Бачныя толькі табе, на гэтым тэлефоне або камп’ютары.|Видно лише тобі, на цьому телефоні чи комп’ютері.|Widoczne tylko dla Ciebie, na tym urządzeniu.|Only you can see these, on this device.|Nur für dich sichtbar, auf diesem Gerät.|Visibles par toi seul, sur cet appareil.|Solo los ves tú, en este dispositivo.|Li vedi solo tu, su questo dispositivo.|Matai tik tu, šiame įrenginyje.|Sadece sen görürsün, bu cihazda.
Я здесь|Я тут|Я тут|Jestem tutaj|I’m here|Ich bin hier|Je suis ici|Estoy aquí|Sono qui|Aš čia|Buradayım
Удалить|Выдаліць|Видалити|Usuń|Delete|Löschen|Supprimer|Eliminar|Elimina|Ištrinti|Sil
Изменить|Змяніць|Змінити|Zmień|Edit|Ändern|Modifier|Editar|Modifica|Keisti|Düzenle
Точно удалить?|Дакладна выдаліць?|Точно видалити?|Na pewno usunąć?|Really delete?|Wirklich löschen?|Vraiment supprimer ?|¿Eliminar seguro?|Eliminare davvero?|Tikrai ištrinti?|Silinsin mi?
Пока пусто. Найди адрес или нажми на карту, потом сердечко в карточке.|Пакуль пуста. Знайдзі адрас або націсні на карту, потым сэрцайка ў картцы.|Поки порожньо. Знайди адресу або натисни на карту, потім сердечко в картці.|Na razie pusto. Znajdź adres lub dotknij mapy, potem serduszka na karcie.|Empty for now. Find an address or tap the map, then tap the heart.|Noch leer. Such eine Adresse oder tippe auf die Karte, dann auf das Herz.|Vide pour l’instant. Cherche une adresse ou touche la carte, puis le cœur.|Aún vacío. Busca una dirección o toca el mapa y luego el corazón.|Ancora vuoto. Cerca un indirizzo o tocca la mappa, poi il cuore.|Kol kas tuščia. Surask adresą ar paliesk žemėlapį, tada širdelę.|Şimdilik boş. Adres bul veya haritaya dokun, sonra kalbe bas.
Сохранить, где я сейчас|Захаваць, дзе я зараз|Зберегти, де я зараз|Zapisz, gdzie teraz jestem|Save where I am now|Speichern, wo ich gerade bin|Enregistrer ma position|Guardar dónde estoy|Salva dove sono ora|Išsaugoti, kur dabar esu|Bulunduğum yeri kaydet
Школа|Школа|Школа|Szkoła|School|Schule|École|Escuela|Scuola|Mokykla|Okul
Друг|Сябар|Друг|Kolega|Friend|Freund|Ami|Amigo|Amico|Draugas|Arkadaş
Бабушка|Бабуля|Бабуся|Babcia|Grandma|Oma|Mamie|Abuela|Nonna|Močiutė|Büyükanne
Спорт|Спорт|Спорт|Sport|Sport|Sport|Sport|Deporte|Sport|Sportas|Spor
Одежда и обувь|Адзенне і абутак|Одяг і взуття|Odzież i obuwie|Clothes and shoes|Kleidung und Schuhe|Vêtements et chaussures|Ropa y calzado|Vestiti e scarpe|Drabužiai ir avalynė|Giyim ve ayakkabı
Кафе и еда|Кавярні і ежа|Кафе та їжа|Kawiarnie i jedzenie|Cafés and food|Cafés und Essen|Cafés et repas|Cafés y comida|Bar e cibo|Kavinės ir maistas|Kafe ve yemek
Продукты|Прадукты|Продукти|Spożywcze|Groceries|Lebensmittel|Alimentation|Alimentación|Alimentari|Maisto prekės|Market
Красота и аптеки|Прыгажосць і аптэкі|Краса та аптеки|Uroda i apteki|Beauty and pharmacies|Beauty und Apotheken|Beauté et pharmacies|Belleza y farmacias|Bellezza e farmacie|Grožis ir vaistinės|Güzellik ve eczane
Техника|Тэхніка|Техніка|Elektronika|Electronics|Technik|High-tech|Electrónica|Elettronica|Technika|Elektronik
Для дома|Для дома|Для дому|Dla domu|For the home|Für zu Hause|Pour la maison|Para el hogar|Per la casa|Namams|Ev için
Спорт и отдых|Спорт і адпачынак|Спорт і дозвілля|Sport i rozrywka|Sport and leisure|Sport und Freizeit|Sport et loisirs|Deporte y ocio|Sport e svago|Sportas ir laisvalaikis|Spor ve eğlence
Другое|Іншае|Інше|Inne|Other|Sonstiges|Autre|Otros|Altro|Kita|Diğer
Все|Усе|Усі|Wszystkie|All|Alle|Tout|Todo|Tutti|Visos|Tümü
Этаж|Паверх|Поверх|Piętro|Floor|Etage|Étage|Planta|Piano|Aukštas|Kat
не указан на карте|не пазначаны на карце|не вказано на карті|brak na mapie|not on the map|nicht auf der Karte|non indiqué|no indicado|non indicato|nenurodytas|haritada yok
{0} (на уровне входа)|{0} (на ўзроўні ўваходу)|{0} (на рівні входу)|{0} (parter)|{0} (ground level)|{0} (Erdgeschoss)|{0} (rez-de-chaussée)|{0} (planta baja)|{0} (piano terra)|{0} (pirmas aukštas, įėjimas)|{0} (giriş katı)
Что там|Што там|Що там|Co tam jest|What’s there|Was gibt es|Quoi|Qué hay|Cosa c’è|Kas ten|Ne var
Открыто|Адкрыта|Відчинено|Otwarte|Open|Geöffnet|Ouvert|Abierto|Aperto|Atidaryta|Açık
Такого магазина в списке нет.|Такой крамы ў спісе няма.|Такого магазину в списку немає.|Nie ma takiego sklepu na liście.|No such shop in the list.|Dieses Geschäft ist nicht in der Liste.|Ce magasin n’est pas dans la liste.|Esa tienda no está en la lista.|Questo negozio non è nell’elenco.|Tokios parduotuvės sąraše nėra.|Listede böyle mağaza yok.
Для этого центра списка магазинов пока нет.|Для гэтага цэнтра спіса крам пакуль няма.|Для цього центру списку магазинів поки немає.|Dla tej galerii nie ma jeszcze listy sklepów.|No shop list for this mall yet.|Für dieses Zentrum gibt es noch keine Liste.|Pas encore de liste pour ce centre.|Aún no hay lista de tiendas de este centro.|Ancora nessun elenco per questo centro.|Šio centro parduotuvių sąrašo dar nėra.|Bu AVM için henüz liste yok.
Ближайшие рейсы по расписанию|Бліжэйшыя рэйсы па раскладзе|Найближчі рейси за розкладом|Najbliższe odjazdy według rozkładu|Next scheduled departures|Nächste Abfahrten laut Fahrplan|Prochains départs prévus|Próximas salidas según horario|Prossime partenze da orario|Artimiausi reisai pagal tvarkaraštį|Tarifeye göre sıradaki seferler
Загружаю…|Загружаю…|Завантажую…|Ładuję…|Loading…|Lädt…|Chargement…|Cargando…|Carico…|Įkeliama…|Yükleniyor…
Для этой остановки расписания нет.|Для гэтага прыпынку раскладу няма.|Для цієї зупинки розкладу немає.|Brak rozkładu dla tego przystanku.|No timetable for this stop.|Kein Fahrplan für diese Haltestelle.|Pas d’horaires pour cet arrêt.|No hay horario para esta parada.|Nessun orario per questa fermata.|Šios stotelės tvarkaraščio nėra.|Bu durak için tarife yok.
(ост. {0})|(прып. {0})|(зуп. {0})|(przyst. {0})|(stop {0})|(Halt {0})|(arrêt {0})|(parada {0})|(fermata {0})|(stot. {0})|(durak {0})
сейчас|зараз|зараз|teraz|now|jetzt|maintenant|ahora|ora|dabar|şimdi
через {0} мин|праз {0} хв|через {0} хв|za {0} min|in {0} min|in {0} Min|dans {0} min|en {0} min|tra {0} min|po {0} min|{0} dk
В ближайшее время рейсов нет.|У бліжэйшы час рэйсаў няма.|Найближчим часом рейсів немає.|Brak odjazdów w najbliższym czasie.|No departures soon.|Demnächst keine Abfahrten.|Pas de départ prochainement.|No hay salidas próximas.|Nessuna partenza a breve.|Artimiausiu metu reisų nėra.|Yakında sefer yok.
Расписание не загрузилось. Проверь интернет и попробуй ещё раз.|Расклад не загрузіўся. Правер інтэрнэт і паспрабуй яшчэ раз.|Розклад не завантажився. Перевір інтернет і спробуй ще раз.|Rozkład się nie załadował. Sprawdź internet i spróbuj ponownie.|Timetable didn’t load. Check your connection and try again.|Fahrplan nicht geladen. Prüfe das Internet und versuch es erneut.|Horaires non chargés. Vérifie ta connexion et réessaie.|El horario no cargó. Revisa internet e inténtalo de nuevo.|Orario non caricato. Controlla internet e riprova.|Tvarkaraštis neįsikėlė. Patikrink internetą ir bandyk dar kartą.|Tarife yüklenmedi. İnterneti kontrol edip tekrar dene.
Моё место|Маё месца|Моє місце|Moje miejsce|My place|Mein Ort|Mon lieu|Mi lugar|Il mio luogo|Mano vieta|Yerim
Торговый центр|Гандлёвы цэнтр|Торговий центр|Galeria handlowa|Shopping mall|Einkaufszentrum|Centre commercial|Centro comercial|Centro commerciale|Prekybos centras|AVM
{0}, этаж {1}|{0}, паверх {1}|{0}, поверх {1}|{0}, piętro {1}|{0}, floor {1}|{0}, Etage {1}|{0}, étage {1}|{0}, planta {1}|{0}, piano {1}|{0}, {1} aukštas|{0}, kat {1}
Адрес|Адрас|Адреса|Adres|Address|Adresse|Adresse|Dirección|Indirizzo|Adresas|Adres
Место|Месца|Місце|Miejsce|Place|Ort|Lieu|Lugar|Luogo|Vieta|Yer
Ищу…|Шукаю…|Шукаю…|Szukam…|Searching…|Suche…|Recherche…|Buscando…|Cerco…|Ieškoma…|Aranıyor…
Поиск не сработал. Проверь интернет и попробуй ещё раз.|Пошук не спрацаваў. Правер інтэрнэт і паспрабуй яшчэ раз.|Пошук не спрацював. Перевір інтернет і спробуй ще раз.|Wyszukiwanie nie zadziałało. Sprawdź internet i spróbuj ponownie.|Search failed. Check your connection and try again.|Suche fehlgeschlagen. Prüfe das Internet und versuch es erneut.|La recherche a échoué. Vérifie ta connexion et réessaie.|La búsqueda falló. Revisa internet e inténtalo de nuevo.|Ricerca non riuscita. Controlla internet e riprova.|Paieška nepavyko. Patikrink internetą ir bandyk dar kartą.|Arama başarısız. İnterneti kontrol edip tekrar dene.
Настройки|Налады|Налаштування|Ustawienia|Settings|Einstellungen|Réglages|Ajustes|Impostazioni|Nustatymai|Ayarlar
Закрыть|Закрыць|Закрити|Zamknij|Close|Schließen|Fermer|Cerrar|Chiudi|Uždaryti|Kapat
Язык|Мова|Мова|Język|Language|Sprache|Langue|Idioma|Lingua|Kalba|Dil
Цвет карты|Колер карты|Колір карти|Kolor mapy|Map colour|Kartenfarbe|Couleur de la carte|Color del mapa|Colore della mappa|Žemėlapio spalva|Harita rengi
Авто|Аўта|Авто|Auto|Auto|Auto|Auto|Auto|Auto|Automatinis|Otomatik
Светлая|Светлая|Світла|Jasna|Light|Hell|Claire|Claro|Chiara|Šviesus|Açık
Тёмная|Цёмная|Темна|Ciemna|Dark|Dunkel|Sombre|Oscuro|Scura|Tamsus|Koyu
Чёрная|Чорная|Чорна|Czarna|Black|Schwarz|Noire|Negro|Nera|Juodas|Siyah
Тёплая|Цёплая|Тепла|Ciepła|Warm|Warm|Chaude|Cálido|Calda|Šiltas|Sıcak
Серая|Шэрая|Сіра|Szara|Grey|Grau|Grise|Gris|Grigia|Pilkas|Gri
Авто: днём светлая, после заката тёмная.|Аўта: днём светлая, пасля захаду цёмная.|Авто: вдень світла, після заходу сонця темна.|Auto: w dzień jasna, po zachodzie słońca ciemna.|Auto: light by day, dark after sunset.|Auto: tagsüber hell, nach Sonnenuntergang dunkel.|Auto : claire le jour, sombre après le coucher du soleil.|Auto: claro de día, oscuro tras la puesta de sol.|Auto: chiara di giorno, scura dopo il tramonto.|Automatinis: dieną šviesus, po saulėlydžio tamsus.|Otomatik: gündüz açık, gün batımından sonra koyu.
Ресторан|Рэстаран|Ресторан|Restauracja|Restaurant|Restaurant|Restaurant|Restaurante|Ristorante|Restoranas|Restoran
Фастфуд|Фастфуд|Фастфуд|Fast food|Fast food|Imbiss|Restauration rapide|Comida rápida|Fast food|Greitas maistas|Fast food
Кафе|Кавярня|Кафе|Kawiarnia|Café|Café|Café|Cafetería|Caffè|Kavinė|Kafe
Бар|Бар|Бар|Bar|Bar|Bar|Bar|Bar|Bar|Baras|Bar
Аптека|Аптэка|Аптека|Apteka|Pharmacy|Apotheke|Pharmacie|Farmacia|Farmacia|Vaistinė|Eczane
Банк|Банк|Банк|Bank|Bank|Bank|Banque|Banco|Banca|Bankas|Banka
Магазин|Крама|Магазин|Sklep|Shop|Geschäft|Magasin|Tienda|Negozio|Parduotuvė|Mağaza
Супермаркет|Супермаркет|Супермаркет|Supermarket|Supermarket|Supermarkt|Supermarché|Supermercado|Supermercato|Prekybos centras|Süpermarket
Одежда|Адзенне|Одяг|Odzież|Clothes|Kleidung|Vêtements|Ropa|Vestiti|Drabužiai|Giyim
Больница|Бальніца|Лікарня|Szpital|Hospital|Krankenhaus|Hôpital|Hospital|Ospedale|Ligoninė|Hastane
Врач|Урач|Лікар|Lekarz|Doctor|Arzt|Médecin|Médico|Medico|Gydytojas|Doktor
Учёба|Вучоба|Навчання|Nauka|College|Bildung|Études|Estudios|Studi|Mokslas|Eğitim
Университет|Універсітэт|Університет|Uniwersytet|University|Universität|Université|Universidad|Università|Universitetas|Üniversite
Библиотека|Бібліятэка|Бібліотека|Biblioteka|Library|Bibliothek|Bibliothèque|Biblioteca|Biblioteca|Biblioteka|Kütüphane
Музей|Музей|Музей|Muzeum|Museum|Museum|Musée|Museo|Museo|Muziejus|Müze
Достопримечательность|Славутасць|Пам’ятка|Atrakcja|Attraction|Sehenswürdigkeit|Site touristique|Atracción|Attrazione|Lankytina vieta|Gezilecek yer
Парк|Парк|Парк|Park|Park|Park|Parc|Parque|Parco|Parkas|Park
Стадион|Стадыён|Стадіон|Stadion|Stadium|Stadion|Stade|Estadio|Stadio|Stadionas|Stadyum
Кино|Кіно|Кіно|Kino|Cinema|Kino|Cinéma|Cine|Cinema|Kinas|Sinema
Театр|Тэатр|Театр|Teatr|Theatre|Theater|Théâtre|Teatro|Teatro|Teatras|Tiyatro
Отель|Гатэль|Готель|Hotel|Hotel|Hotel|Hôtel|Hotel|Hotel|Viešbutis|Otel
Почта|Пошта|Пошта|Poczta|Post office|Post|Poste|Correos|Posta|Paštas|Postane
Полиция|Паліцыя|Поліція|Policja|Police|Polizei|Police|Policía|Polizia|Policija|Polis
Пекарня|Пякарня|Пекарня|Piekarnia|Bakery|Bäckerei|Boulangerie|Panadería|Panetteria|Kepykla|Fırın
Парикмахерская|Цырульня|Перукарня|Fryzjer|Hairdresser|Friseur|Coiffeur|Peluquería|Parrucchiere|Kirpykla|Kuaför
Храм|Храм|Храм|Świątynia|Place of worship|Gotteshaus|Lieu de culte|Templo|Luogo di culto|Maldos namai|İbadethane
Фитнес|Фітнес|Фітнес|Fitness|Fitness|Fitness|Fitness|Gimnasio|Palestra|Sporto klubas|Spor salonu
Заправка|Запраўка|Заправка|Stacja paliw|Petrol station|Tankstelle|Station-service|Gasolinera|Distributore|Degalinė|Benzinlik
Администрация|Адміністрацыя|Адміністрація|Urząd|Town hall|Verwaltung|Mairie|Ayuntamiento|Municipio|Savivaldybė|Belediye
Офис|Офіс|Офіс|Biuro|Office|Büro|Bureau|Oficina|Ufficio|Biuras|Ofis
Мороженое|Марозіва|Морозиво|Lody|Ice cream|Eis|Glaces|Helados|Gelato|Ledai|Dondurma
Электроника|Электроніка|Електроніка|Elektronika|Electronics|Elektronik|Électronique|Electrónica|Elettronica|Elektronika|Elektronik
Детский сад|Дзіцячы сад|Дитячий садок|Przedszkole|Kindergarten|Kindergarten|École maternelle|Guardería|Asilo|Darželis|Anaokulu
Стоматолог|Стаматолаг|Стоматолог|Dentysta|Dentist|Zahnarzt|Dentiste|Dentista|Dentista|Odontologas|Diş hekimi
Детская площадка|Дзіцячая пляцоўка|Дитячий майданчик|Plac zabaw|Playground|Spielplatz|Aire de jeux|Parque infantil|Parco giochi|Žaidimų aikštelė|Oyun parkı
Красота|Прыгажосць|Краса|Uroda|Beauty|Kosmetik|Beauté|Belleza|Bellezza|Grožis|Güzellik
Музыка|Музыка|Музика|Muzyka|Music|Musik|Musique|Música|Musica|Muzika|Müzik
Галерея|Галерэя|Галерея|Galeria|Gallery|Galerie|Galerie|Galería|Galleria|Galerija|Galeri
Города|Гарады|Міста|Miasta|Cities|Städte|Villes|Ciudades|Città|Miestai|Şehirler
Город|Горад|Місто|Miasto|City|Stadt|Ville|Ciudad|Città|Miestas|Şehir
Найти город|Знайсці горад|Знайти місто|Znajdź miasto|Find a city|Stadt suchen|Chercher une ville|Buscar ciudad|Cerca una città|Rasti miestą|Şehir ara
Беларусь|Беларусь|Білорусь|Białoruś|Belarus|Belarus|Biélorussie|Bielorrusia|Bielorussia|Baltarusija|Belarus
Украина|Украіна|Україна|Ukraina|Ukraine|Ukraine|Ukraine|Ucrania|Ucraina|Ukraina|Ukrayna
Граница Беларуси с Украиной закрыта. Проехать можно только через Польшу.|Мяжа Беларусі з Украінай закрыта. Праехаць можна толькі праз Польшчу.|Кордон Білорусі з Україною закритий. Проїхати можна лише через Польщу.|Granica Białorusi z Ukrainą jest zamknięta. Przejazd tylko przez Polskę.|The Belarus–Ukraine border is closed. You can only drive through Poland.|Die Grenze zwischen Belarus und der Ukraine ist geschlossen. Die Fahrt geht nur über Polen.|La frontière entre le Bélarus et l’Ukraine est fermée. Il faut passer par la Pologne.|La frontera entre Bielorrusia y Ucrania está cerrada. Solo se puede pasar por Polonia.|Il confine tra Bielorussia e Ucraina è chiuso. Si passa solo dalla Polonia.|Baltarusijos ir Ukrainos siena uždaryta. Pravažiuoti galima tik per Lenkiją.|Belarus–Ukrayna sınırı kapalı. Yalnızca Polonya üzerinden geçilebilir.
Справа дорога и очередь. Сама проверка на границе занимает ещё время.|Справа дарога і чарга. Сама праверка на мяжы займае яшчэ час.|Праворуч дорога і черга. Сама перевірка на кордоні займає ще час.|Po prawej droga i kolejka. Sama kontrola na granicy zajmuje dodatkowy czas.|On the right: driving and queue. The border check itself takes extra time.|Rechts: Fahrt und Schlange. Die Kontrolle selbst dauert zusätzlich.|À droite : route et attente. Le contrôle prend du temps en plus.|A la derecha: viaje y cola. El control lleva más tiempo.|A destra: viaggio e coda. Il controllo richiede altro tempo.|Dešinėje kelias ir eilė. Pati patikra užima papildomai laiko.|Sağda: yol ve kuyruk. Kontrolün kendisi ek zaman alır.
В Украине война. Линию фронта, блокпосты, тревоги и комендантский час маршрут не учитывает.|Ва Украіне вайна. Лінію фронту, блокпасты, трывогі і каменданцкую гадзіну маршрут не ўлічвае.|В Україні війна. Лінію фронту, блокпости, тривоги і комендантську годину маршрут не враховує.|W Ukrainie trwa wojna. Trasa nie uwzględnia linii frontu, blokad, alarmów ani godziny policyjnej.|There is a war in Ukraine. The route ignores the front line, checkpoints, air alerts and curfew.|In der Ukraine ist Krieg. Frontlinie, Kontrollposten, Luftalarm und Ausgangssperre sind nicht berücksichtigt.|L’Ukraine est en guerre. Le trajet ignore le front, les barrages, les alertes et le couvre-feu.|Ucrania está en guerra. La ruta no tiene en cuenta el frente, los controles, las alertas ni el toque de queda.|L’Ucraina è in guerra. Il percorso non considera il fronte, i posti di blocco, gli allarmi e il coprifuoco.|Ukrainoje vyksta karas. Maršrutas neįvertina fronto linijos, postų, oro pavojaus ir komendanto valandos.|Ukrayna’da savaş var. Rota cepheyi, kontrol noktalarını, alarmları ve sokağa çıkma yasağını hesaba katmaz.
Зосин|Зосін|Зосін|Zosin|Zosin|Zosin|Zosin|Zosin|Zosin|Zosin|Zosin
Устилуг|Усцілуг|Устилуг|Uściług|Ustyluh|Ustyluh|Ustyluh|Ustyluh|Ustyluh|Ustyluh|Ustyluh
Долгобычув|Далгабычаў|Долгобичув|Dołhobyczów|Dołhobyczów|Dołhobyczów|Dołhobyczów|Dołhobyczów|Dołhobyczów|Dołhobyczów|Dołhobyczów
Угринов|Угрынаў|Угринів|Uhrynów|Uhryniv|Uhryniv|Uhryniv|Uhryniv|Uhryniv|Uhryniv|Uhryniv
Гребенне|Грэбеннэ|Гребенне|Hrebenne|Hrebenne|Hrebenne|Hrebenne|Hrebenne|Hrebenne|Hrebenne|Hrebenne
Рава-Русская|Рава-Руская|Рава-Руська|Rawa Ruska|Rava-Ruska|Rava-Ruska|Rava-Ruska|Rava-Ruska|Rava-Ruska|Rava-Ruska|Rava-Ruska
Будомеж|Будамеж|Будомєж|Budomierz|Budomierz|Budomierz|Budomierz|Budomierz|Budomierz|Budomierz|Budomierz
Грушев|Грушаў|Грушів|Hruszów|Hrushiv|Hrushiv|Hrushiv|Hrushiv|Hrushiv|Hrushiv|Hrushiv
Корчова|Карчова|Корчова|Korczowa|Korczowa|Korczowa|Korczowa|Korczowa|Korczowa|Korczowa|Korczowa
Краковец|Кракавец|Краковець|Krakowiec|Krakovets|Krakovets|Krakovets|Krakovets|Krakovets|Krakovets|Krakovets
Медыка|Медыка|Медика|Medyka|Medyka|Medyka|Medyka|Medyka|Medyka|Medyka|Medyka
Шегини|Шагіні|Шегині|Szeginie|Shehyni|Shehyni|Shehyni|Shehyni|Shehyni|Shehyni|Shehyni
Мальховице|Мальхавіцэ|Мальховіце|Malhowice|Malhowice|Malhowice|Malhowice|Malhowice|Malhowice|Malhowice|Malhowice
Нижанковичи|Ніжанкавічы|Нижанковичі|Niżankowice|Nyzhankovychi|Nyzhankovychi|Nyzhankovychi|Nyzhankovychi|Nyzhankovychi|Nyzhankovychi|Nyzhankovychi
Кросценко|Красцэнка|Кросьценко|Krościenko|Krościenko|Krościenko|Krościenko|Krościenko|Krościenko|Krościenko|Krościenko
Смильница|Смільніца|Смільниця|Smolnica|Smilnytsia|Smilnytsia|Smilnytsia|Smilnytsia|Smilnytsia|Smilnytsia|Smilnytsia
Время метро примерное: точного открытого расписания у него нет. Во время тревоги движение может меняться.|Час метро прыблізны: дакладнага адкрытага раскладу няма. Падчас трывогі рух можа змяняцца.|Час метро приблизний: точного відкритого розкладу немає. Під час тривоги рух може змінюватися.|Czas metra jest przybliżony: brak otwartego rozkładu. Podczas alarmu ruch może się zmienić.|Metro times are approximate: there is no open timetable. Service may change during air alerts.|Die U-Bahn-Zeiten sind ungefähr: Es gibt keinen offenen Fahrplan. Bei Luftalarm kann sich der Verkehr ändern.|Les horaires du métro sont approximatifs : pas d’horaire ouvert. Le trafic peut changer en cas d’alerte.|Los tiempos del metro son aproximados: no hay horario abierto. El servicio puede cambiar durante las alertas.|I tempi della metro sono approssimativi: non c’è un orario aperto. Il servizio può cambiare durante gli allarmi.|Metro laikas apytikslis: atviro tvarkaraščio nėra. Per oro pavojų eismas gali keistis.|Metro süreleri yaklaşıktır: açık tarife yok. Alarm sırasında seferler değişebilir.
Откуда|Адкуль|Звідки|Skąd|From|Von|Départ|Desde|Da|Iš|Nereden
Откуда поедем?|Адкуль паедзем?|Звідки поїдемо?|Skąd jedziemy?|Where from?|Von wo geht’s los?|D’où part-on ?|¿Desde dónde?|Da dove partiamo?|Iš kur važiuosime?|Nereden yola çıkıyoruz?
Выбрать место|Выбраць месца|Обрати місце|Wybierz miejsce|Choose a place|Ort wählen|Choisir un lieu|Elegir lugar|Scegli un luogo|Pasirinkti vietą|Yer seç
Литва|Літва|Литва|Litwa|Lithuania|Litauen|Lituanie|Lituania|Lituania|Lietuva|Litvanya
Мядининкай|Мядзінінкай|Мядінінкай|Miedniki|Medininkai|Medininkai|Medininkai|Medininkai|Medininkai|Medininkai|Medininkai
Каменный Лог|Каменны Лог|Кам’яний Лог|Kamienny Łog|Kamenny Log|Kamenny Log|Kamenny Log|Kamenny Log|Kamenny Log|Kamenyj Logas|Kamenny Log
Шальчининкай|Шальчынінкай|Шальчинінкай|Soleczniki|Šalčininkai|Šalčininkai|Šalčininkai|Šalčininkai|Šalčininkai|Šalčininkai|Šalčininkai
Бенякони|Беняконі|Беняконі|Bieniakonie|Benyakoni|Benjakoni|Benyakoni|Benyakoni|Benyakoni|Benekainys|Benyakoni
Польша выборочно проверяет документы на въезде из Литвы. Возьми паспорт.|Польшча выбарачна правярае дакументы на ўездзе з Літвы. Вазьмі пашпарт.|Польща вибірково перевіряє документи на в’їзді з Литви. Візьми паспорт.|Polska wyrywkowo sprawdza dokumenty na wjeździe z Litwy. Weź paszport lub dowód.|Poland spot-checks documents when entering from Lithuania. Bring your passport.|Polen kontrolliert stichprobenartig bei der Einreise aus Litauen. Nimm den Ausweis mit.|La Pologne contrôle parfois les papiers à l’entrée depuis la Lituanie. Prends ton passeport.|Polonia hace controles aleatorios al entrar desde Lituania. Lleva el pasaporte.|La Polonia fa controlli a campione all’ingresso dalla Lituania. Porta il passaporto.|Lenkija pasirinktinai tikrina dokumentus įvažiuojant iš Lietuvos. Pasiimk pasą.|Polonya, Litvanya’dan girişte rastgele belge kontrolü yapıyor. Pasaportunu al.
Чехия|Чэхія|Чехія|Czechy|Czechia|Tschechien|Tchéquie|Chequia|Cechia|Čekija|Çekya
Латвия|Латвія|Латвія|Łotwa|Latvia|Lettland|Lettonie|Letonia|Lettonia|Latvija|Letonya
Эстония|Эстонія|Естонія|Estonia|Estonia|Estland|Estonie|Estonia|Estonia|Estija|Estonya
Патерниеки|Патэрніекі|Патернієкі|Paternieki|Pāternieki|Pāternieki|Pāternieki|Pāternieki|Pāternieki|Pāternieki|Pāternieki
Григоровщина|Грыгароўшчына|Григорівщина|Hryharouszczyna|Hryharowshchyna|Hryharowschtschyna|Hryharowshchyna|Hryharowshchyna|Hryharowshchyna|Grigorovščina|Hryharowshchyna
Жди: {0} → {1}|Чакай: {0} → {1}|Чекай: {0} → {1}|Czekaj: {0} → {1}|Wait for: {0} → {1}|Warten: {0} → {1}|Attends : {0} → {1}|Espera: {0} → {1}|Aspetta: {0} → {1}|Lauk: {0} → {1}|Bekle: {0} → {1}
Пешком до «{0}»|Пешшу да «{0}»|Пішки до «{0}»|Pieszo do „{0}”|Walk to {0}|Zu Fuß bis „{0}“|À pied jusqu’à « {0} »|A pie hasta {0}|A piedi fino a {0}|Pėsčiomis iki {0}|{0} durağına yürü
Пешком до цели|Пешшу да мэты|Пішки до цілі|Pieszo do celu|Walk to the destination|Zu Fuß bis zum Ziel|À pied jusqu’à l’arrivée|A pie hasta el destino|A piedi fino a destinazione|Pėsčiomis iki tikslo|Hedefe yürü
Выйти на «{0}»|Выйсці на «{0}»|Вийти на «{0}»|Wysiądź: {0}|Get off at {0}|Aussteigen: {0}|Descends à « {0} »|Baja en {0}|Scendi a {0}|Išlipk: {0}|{0} durağında in
Выходи на следующей|Выходзь на наступнай|Виходь на наступній|Wysiądź na następnym|Get off at the next stop|Nächste Haltestelle aussteigen|Descends au prochain arrêt|Baja en la próxima|Scendi alla prossima|Išlipk kitoje stotelėje|Sonraki durakta in
Выходи здесь|Выходзь тут|Виходь тут|Wysiądź tutaj|Get off here|Hier aussteigen|Descends ici|Baja aquí|Scendi qui|Išlipk čia|Burada in
Следующая остановка твоя: {0}|Наступны прыпынак твой: {0}|Наступна зупинка твоя: {0}|Następny przystanek jest twój: {0}|The next stop is yours: {0}|Die nächste Haltestelle ist deine: {0}|Le prochain arrêt est le tien : {0}|La próxima parada es la tuya: {0}|La prossima fermata è la tua: {0}|Kita stotelė tavo: {0}|Sonraki durak seninki: {0}
Можно не спешить, выйти в {0}|Можна не спяшацца, выйсці ў {0}|Можна не поспішати, вийти о {0}|Bez pośpiechu, wyjdź o {0}|No rush, leave at {0}|Keine Eile, los um {0}|Pas de hâte, pars à {0}|Sin prisa, sal a las {0}|Con calma, esci alle {0}|Neskubėk, išeik {0}|Acele etme, {0} çık
Нашёл новый вариант|Знайшоў новы варыянт|Знайшов новий варіант|Znalazłem nowe połączenie|Found a new option|Neue Verbindung gefunden|Nouvel itinéraire trouvé|He encontrado otra opción|Ho trovato un’altra opzione|Radau naują variantą|Yeni seçenek bulundu
Словакия|Славакія|Словаччина|Słowacja|Slovakia|Slowakei|Slovaquie|Eslovaquia|Slovacchia|Slovakija|Slovakya
Словения|Славенія|Словенія|Słowenia|Slovenia|Slowenien|Slovénie|Eslovenia|Slovenia|Slovėnija|Slovenya
Хорватия|Харватыя|Хорватія|Chorwacja|Croatia|Kroatien|Croatie|Croacia|Croazia|Kroatija|Hırvatistan
Босния и Герцеговина|Боснія і Герцагавіна|Боснія і Герцеговина|Bośnia i Hercegowina|Bosnia and Herzegovina|Bosnien und Herzegowina|Bosnie-Herzégovine|Bosnia y Herzegovina|Bosnia ed Erzegovina|Bosnija ir Hercegovina|Bosna-Hersek
Сербия|Сербія|Сербія|Serbia|Serbia|Serbien|Serbie|Serbia|Serbia|Serbija|Sırbistan
Черногория|Чарнагорыя|Чорногорія|Czarnogóra|Montenegro|Montenegro|Monténégro|Montenegro|Montenegro|Juodkalnija|Karadağ
Северная Македония|Паўночная Македонія|Північна Македонія|Macedonia Północna|North Macedonia|Nordmazedonien|Macédoine du Nord|Macedonia del Norte|Macedonia del Nord|Šiaurės Makedonija|Kuzey Makedonya
Болгария|Балгарыя|Болгарія|Bułgaria|Bulgaria|Bulgarien|Bulgarie|Bulgaria|Bulgaria|Bulgarija|Bulgaristan
Вишне-Немецке|Вішне-Нямецке|Вишнє-Нємецьке|Vyšné Nemecké|Vyšné Nemecké|Vyšné Nemecké|Vyšné Nemecké|Vyšné Nemecké|Vyšné Nemecké|Vyšné Nemecké|Vyšné Nemecké
Ужгород|Ужгарад|Ужгород|Użhorod|Uzhhorod|Uschhorod|Oujhorod|Úzhgorod|Užhorod|Užhorodas|Ujhorod
Убля|Убля|Убля|Ubľa|Ubľa|Ubľa|Ubľa|Ubľa|Ubľa|Ubľa|Ubľa
Малый Берёзный|Малы Бярозны|Малий Березний|Małe Berezne|Malyi Bereznyi|Malyj Beresnyj|Malyi Bereznyi|Malyi Bereznyi|Malyi Bereznyi|Malyj Bereznyj|Malıy Bereznıy
По пути паспортный контроль: {0}. Время на границе не учтено.|Па дарозе пашпартны кантроль: {0}. Час на мяжы не ўлічаны.|Дорогою паспортний контроль: {0}. Час на кордоні не враховано.|Po drodze kontrola paszportowa: {0}. Czas na granicy nie jest wliczony.|Passport control on the way: {0}. Border time is not included.|Passkontrolle unterwegs: {0}. Grenzzeit nicht eingerechnet.|Contrôle des passeports en route : {0}. Temps à la frontière non compté.|Control de pasaportes en ruta: {0}. No incluye el tiempo en la frontera.|Controllo passaporti lungo il percorso: {0}. Tempo al confine non incluso.|Pakeliui pasų kontrolė: {0}. Laikas pasienyje neįskaičiuotas.|Yolda pasaport kontrolü: {0}. Sınır süresi dahil değil.
Венгрия|Венгрыя|Угорщина|Węgry|Hungary|Ungarn|Hongrie|Hungría|Ungheria|Vengrija|Macaristan
Румыния|Румынія|Румунія|Rumunia|Romania|Rumänien|Roumanie|Rumanía|Romania|Rumunija|Romanya
Молдова|Малдова|Молдова|Mołdawia|Moldova|Moldau|Moldavie|Moldavia|Moldavia|Moldova|Moldova
Захонь|Захань|Захонь|Záhony|Záhony|Záhony|Záhony|Záhony|Záhony|Záhony|Záhony
Чоп|Чоп|Чоп|Czop|Chop|Chop|Chop|Chop|Chop|Chop|Chop
Берегшурань|Берагшурань|Берегшурань|Beregsurány|Beregsurány|Beregsurány|Beregsurány|Beregsurány|Beregsurány|Beregsurány|Beregsurány
Лужанка|Лужанка|Лужанка|Łużanka|Luzhanka|Luzhanka|Luzhanka|Luzhanka|Luzhanka|Luzhanka|Luzhanka
Тисабеч|Цісабеч|Тісабеч|Tiszabecs|Tiszabecs|Tiszabecs|Tiszabecs|Tiszabecs|Tiszabecs|Tiszabecs|Tiszabecs
Вилок|Вілак|Вилок|Wyłok|Vylok|Vylok|Vylok|Vylok|Vylok|Vylok|Vylok
Сирет|Сірэт|Сірет|Siret|Siret|Siret|Siret|Siret|Siret|Siret|Siret
Порубное|Парубнае|Порубне|Porubne|Porubne|Porubne|Porubne|Porubne|Porubne|Porubne|Porubne
Халмеу|Халмеу|Халмеу|Halmeu|Halmeu|Halmeu|Halmeu|Halmeu|Halmeu|Halmeu|Halmeu
Дьяково|Дзьякава|Дякове|Diakowe|Diakove|Diakove|Diakove|Diakove|Diakove|Diakove|Diakove
Сигету-Мармацией|Сігету-Мармацыей|Сігету-Мармацієй|Sighetu Marmației|Sighetu Marmației|Sighetu Marmației|Sighetu Marmației|Sighetu Marmației|Sighetu Marmației|Sighetu Marmației|Sighetu Marmației
Солотвино|Салотвіна|Солотвино|Sołotwino|Solotvyno|Solotvyno|Solotvyno|Solotvyno|Solotvyno|Solotvyno|Solotvyno
Крива|Крыва|Крива|Criva|Criva|Criva|Criva|Criva|Criva|Criva|Criva
Мамалыга|Мамалыга|Мамалига|Mamałyga|Mamalyha|Mamalyha|Mamalyha|Mamalyha|Mamalyha|Mamalyha|Mamalyha
Отачь|Отач|Отач|Otaci|Otaci|Otaci|Otaci|Otaci|Otaci|Otaci|Otaci
Могилёв-Подольский|Магілёў-Падольскі|Могилів-Подільський|Mohylów Podolski|Mohyliv-Podilskyi|Mohyliv-Podilskyi|Mohyliv-Podilskyi|Mohyliv-Podilskyi|Mohyliv-Podilskyi|Mohyliv-Podilskyi|Mohyliv-Podilskyi
Паланка|Паланка|Паланка|Palanca|Palanca|Palanca|Palanca|Palanca|Palanca|Palanca|Palanca
Маяки|Маякі|Маяки|Majaki|Maiaky|Maiaky|Maiaky|Maiaky|Maiaky|Maiaky|Maiaky
Джурджулешты|Джурджулешты|Джурджулешти|Giurgiulești|Giurgiulești|Giurgiulești|Giurgiulești|Giurgiulești|Giurgiulești|Giurgiulești|Giurgiulești
Рени|Рэні|Рені|Reni|Reni|Reni|Reni|Reni|Reni|Reni|Reni
Косово|Косава|Косово|Kosowo|Kosovo|Kosovo|Kosovo|Kosovo|Kosovo|Kosovas|Kosova
Пробки|Заторы|Затори|Korki|Traffic|Verkehr|Trafic|Tráfico|Traffico|Eismas|Trafik
Время с учётом пробок|Час з улікам затораў|Час з урахуванням заторів|Czas z uwzględnieniem korków|Time includes live traffic|Zeit mit aktuellem Verkehr|Durée avec le trafic|Tiempo con tráfico|Tempo con traffico|Laikas su spūstimis|Süre trafiğe göre
+{0} из-за пробок|+{0} праз заторы|+{0} через затори|+{0} przez korki|+{0} due to traffic|+{0} wegen Stau|+{0} à cause du trafic|+{0} por el tráfico|+{0} per il traffico|+{0} dėl spūsčių|Trafik nedeniyle +{0}
В объезд пробок|У аб’езд затораў|В об’їзд заторів|Objazd korków|Avoids traffic|Stau umfahren|Évite les bouchons|Evita el atasco|Evita il traffico|Aplenkia spūstis|Trafiği atlat
Авария|Аварыя|Аварія|Wypadek|Accident|Unfall|Accident|Accidente|Incidente|Avarija|Kaza
Опасность на дороге|Небяспека на дарозе|Небезпека на дорозі|Niebezpieczeństwo na drodze|Road hazard|Gefahr auf der Straße|Danger sur la route|Peligro en la vía|Pericolo sulla strada|Pavojus kelyje|Yolda tehlike
Полоса закрыта|Паласа закрыта|Смугу закрито|Zamknięty pas|Lane closed|Spur gesperrt|Voie fermée|Carril cerrado|Corsia chiusa|Uždaryta juosta|Şerit kapalı
Дорога закрыта|Дарога закрыта|Дорогу закрито|Droga zamknięta|Road closed|Straße gesperrt|Route fermée|Carretera cerrada|Strada chiusa|Kelias uždarytas|Yol kapalı
Ремонт дороги|Рамонт дарогі|Ремонт дороги|Roboty drogowe|Roadworks|Baustelle|Travaux|Obras|Lavori in corso|Kelio darbai|Yol çalışması
Сломалась машина|Зламалася машына|Зламалася машина|Zepsuty samochód|Broken-down vehicle|Pannenfahrzeug|Véhicule en panne|Vehículo averiado|Veicolo in panne|Sugedęs automobilis|Arızalı araç
фт|фт|фт|ft|ft|ft|ft|ft|ft|ft|ft
ми|мі|ми|mi|mi|mi|mi|mi|mi|mi|mi
миль/ч|міль/г|миль/год|mph|mph|mph|mph|mph|mph|mph|mph
Через {0} мили {1}|Праз {0} мілі {1}|Через {0} милі {1}|Za {0} mili {1}|In {0} miles, {1}|In {0} Meilen {1}|Dans {0} mile, {1}|En {0} millas, {1}|Tra {0} miglia, {1}|Po {0} mylios {1}|{0} mil sonra {1}
Через {0} футов {1}|Праз {0} футаў {1}|Через {0} футів {1}|Za {0} stóp {1}|In {0} feet, {1}|In {0} Fuß {1}|Dans {0} pieds, {1}|En {0} pies, {1}|Tra {0} piedi, {1}|Po {0} pėdų {1}|{0} fit sonra {1}
Погода|Надвор’е|Погода|Pogoda|Weather|Wetter|Météo|Tiempo|Meteo|Orai|Hava
Погода на карте|Надвор’е на карце|Погода на карті|Pogoda na mapie|Weather on the map|Wetter auf der Karte|Météo sur la carte|Tiempo en el mapa|Meteo sulla mappa|Orai žemėlapyje|Haritada hava durumu
Показывать|Паказваць|Показувати|Pokazuj|Show|Anzeigen|Afficher|Mostrar|Mostra|Rodyti|Göster
Скрыть|Схаваць|Сховати|Ukryj|Hide|Ausblenden|Masquer|Ocultar|Nascondi|Slėpti|Gizle
Расстояния|Адлегласці|Відстані|Odległości|Distances|Entfernungen|Distances|Distancias|Distanze|Atstumai|Mesafeler
Километры|Кіламетры|Кілометри|Kilometry|Kilometres|Kilometer|Kilomètres|Kilómetros|Chilometri|Kilometrai|Kilometre
Мили|Мілі|Милі|Mile|Miles|Meilen|Miles|Millas|Miglia|Mylios|Mil
Это все голоса твоего телефона. Новые добавляются в настройках самого телефона.|Гэта ўсе галасы твайго тэлефона. Новыя дадаюцца ў наладах самога тэлефона.|Це всі голоси твого телефона. Нові додаються в налаштуваннях самого телефона.|To wszystkie głosy w Twoim telefonie. Nowe dodasz w ustawieniach telefonu.|These are all the voices on your phone. You can add more in the phone settings.|Das sind alle Stimmen deines Telefons. Neue fügst du in den Telefoneinstellungen hinzu.|Ce sont toutes les voix de ton téléphone. Ajoutes-en dans ses réglages.|Estas son todas las voces de tu teléfono. Añade más en sus ajustes.|Queste sono tutte le voci del telefono. Aggiungine altre nelle sue impostazioni.|Tai visi tavo telefono balsai. Naujų pridėsi telefono nustatymuose.|Telefonundaki tüm sesler bunlar. Yenilerini telefon ayarlarından ekleyebilirsin.
Тембр|Тэмбр|Тембр|Barwa głosu|Pitch|Tonlage|Tonalité|Tono|Tono|Tembras|Ton
Ниже|Ніжэй|Нижчий|Niższa|Lower|Tiefer|Plus grave|Más grave|Più basso|Žemesnis|Daha kalın
Обычный|Звычайны|Звичайний|Zwykła|Normal|Normal|Normale|Normal|Normale|Įprastas|Normal
Выше|Вышэй|Вищий|Wyższa|Higher|Höher|Plus aigu|Más agudo|Più alto|Aukštesnis|Daha ince
Скорость речи|Хуткасць маўлення|Швидкість мовлення|Szybkość mowy|Speech speed|Sprechtempo|Vitesse de la voix|Velocidad de la voz|Velocità della voce|Kalbėjimo greitis|Konuşma hızı
Спокойно|Спакойна|Спокійно|Spokojnie|Calm|Ruhig|Calme|Tranquila|Calma|Ramiai|Sakin
Обычно|Звычайна|Звичайно|Zwykle|Normal|Normal|Normale|Normal|Normale|Įprastai|Normal
Быстро|Хутка|Швидко|Szybko|Fast|Schnell|Rapide|Rápida|Veloce|Greitai|Hızlı
Облёт|Аблёт|Обліт|Przelot|Flyover|Überflug|Survol|Vuelo|Volo|Skrydis|Uçuş
Облёт маршрута|Аблёт маршруту|Обліт маршруту|Przelot nad trasą|Route flyover|Route überfliegen|Survol de l’itinéraire|Vuelo sobre la ruta|Volo sul percorso|Skrydis virš maršruto|Rota üzerinde uçuş
Остановить облёт|Спыніць аблёт|Зупинити обліт|Zatrzymaj przelot|Stop flyover|Überflug beenden|Arrêter le survol|Parar el vuelo|Ferma il volo|Stabdyti skrydį|Uçuşu durdur
Ясно|Ясна|Ясно|Bezchmurnie|Clear|Klar|Dégagé|Despejado|Sereno|Giedra|Açık
Облачно|Воблачна|Хмарно|Pochmurno|Cloudy|Bewölkt|Nuageux|Nublado|Nuvoloso|Debesuota|Bulutlu
Туман|Туман|Туман|Mgła|Fog|Nebel|Brouillard|Niebla|Nebbia|Rūkas|Sis
Гроза|Навальніца|Гроза|Burza|Thunderstorm|Gewitter|Orage|Tormenta|Temporale|Perkūnija|Fırtına
Снег|Снег|Сніг|Śnieg|Snow|Schnee|Neige|Nieve|Neve|Sniegas|Kar
Дождь|Дождж|Дощ|Deszcz|Rain|Regen|Pluie|Lluvia|Pioggia|Lietus|Yağmur
ветер {0}|вецер {0}|вітер {0}|wiatr {0}|wind {0}|Wind {0}|vent {0}|viento {0}|vento {0}|vėjas {0}|rüzgar {0}
Подъезжает|Пад’язджае|Під’їжджає|Podjeżdża|Arriving|Kommt gerade|Arrive|Llegando|In arrivo|Atvyksta|Geliyor
у тебя через {0}|у цябе праз {0}|у тебе через {0}|u Ciebie za {0}|{0} away|bei dir in {0}|chez toi dans {0}|llega en {0}|da te tra {0}|pas tave po {0}|{0} sonra sende
В пути|У дарозе|У дорозі|W drodze|On the way|Unterwegs|En route|En camino|In viaggio|Kelyje|Yolda
по расписанию|па раскладзе|за розкладом|wg rozkładu|scheduled|laut Fahrplan|selon l’horaire|según horario|da orario|pagal tvarkaraštį|tarifeye göre
На машине избегать|На машыне пазбягаць|Автомобілем уникати|Samochodem unikaj|When driving, avoid|Mit dem Auto meiden|En voiture, éviter|En coche, evitar|In auto, evita|Automobiliu vengti|Arabayla kaçın
Платные дороги|Платныя дарогі|Платні дороги|Drogi płatne|Toll roads|Mautstraßen|Péages|Peajes|Pedaggi|Mokami keliai|Ücretli yollar
Автострады|Аўтастрады|Автостради|Autostrady|Motorways|Autobahnen|Autoroutes|Autopistas|Autostrade|Greitkeliai|Otoyollar
Паромы|Паромы|Пороми|Promy|Ferries|Fähren|Ferries|Ferris|Traghetti|Keltai|Feribotlar
Громкость голоса|Гучнасць голасу|Гучність голосу|Głośność głosu|Voice volume|Lautstärke|Volume de la voix|Volumen de la voz|Volume della voce|Balso garsumas|Ses düzeyi
Тише|Цішэй|Тихіше|Ciszej|Quiet|Leise|Bas|Bajo|Basso|Tyliau|Kısık
Средне|Сярэдне|Середньо|Średnio|Medium|Mittel|Moyen|Medio|Medio|Vidutiniškai|Orta
Громко|Гучна|Гучно|Głośno|Loud|Laut|Fort|Alto|Alto|Garsiai|Yüksek
Азербайджан|Азербайджан|Азербайджан|Azerbejdżan|Azerbaijan|Aserbaidschan|Azerbaïdjan|Azerbaiyán|Azerbaigian|Azerbaidžanas|Azerbaycan
Армения|Арменія|Вірменія|Armenia|Armenia|Armenien|Arménie|Armenia|Armenia|Armėnija|Ermenistan
Грузия|Грузія|Грузія|Gruzja|Georgia|Georgien|Géorgie|Georgia|Georgia|Sakartvelas|Gürcistan
Турция|Турцыя|Туреччина|Turcja|Turkey|Türkei|Turquie|Turquía|Turchia|Turkija|Türkiye
Греция|Грэцыя|Греція|Grecja|Greece|Griechenland|Grèce|Grecia|Grecia|Graikija|Yunanistan
Албания|Албанія|Албанія|Albania|Albania|Albanien|Albanie|Albania|Albania|Albanija|Arnavutluk
Кипр|Кіпр|Кіпр|Cypr|Cyprus|Zypern|Chypre|Chipre|Cipro|Kipras|Kıbrıs
Финляндия|Фінляндыя|Фінляндія|Finlandia|Finland|Finnland|Finlande|Finlandia|Finlandia|Suomija|Finlandiya
Португалия|Партугалія|Португалія|Portugalia|Portugal|Portugal|Portugal|Portugal|Portogallo|Portugalija|Portekiz
Исландия|Ісландыя|Ісландія|Islandia|Iceland|Island|Islande|Islandia|Islanda|Islandija|İzlanda
Ирландия|Ірландыя|Ірландія|Irlandia|Ireland|Irland|Irlande|Irlanda|Irlanda|Airija|İrlanda
Швеция|Швецыя|Швеція|Szwecja|Sweden|Schweden|Suède|Suecia|Svezia|Švedija|İsveç
Норвегия|Нарвегія|Норвегія|Norwegia|Norway|Norwegen|Norvège|Noruega|Norvegia|Norvegija|Norveç
Дания|Данія|Данія|Dania|Denmark|Dänemark|Danemark|Dinamarca|Danimarca|Danija|Danimarka
Великобритания|Вялікабрытанія|Велика Британія|Wielka Brytania|United Kingdom|Großbritannien|Royaume-Uni|Reino Unido|Regno Unito|Jungtinė Karalystė|Birleşik Krallık
Австрия|Аўстрыя|Австрія|Austria|Austria|Österreich|Autriche|Austria|Austria|Austrija|Avusturya
Германия|Германія|Німеччина|Niemcy|Germany|Deutschland|Allemagne|Alemania|Germania|Vokietija|Almanya
Италия|Італія|Італія|Włochy|Italy|Italien|Italie|Italia|Italia|Italija|İtalya
Сан-Марино|Сан-Марына|Сан-Марино|San Marino|San Marino|San Marino|Saint-Marin|San Marino|San Marino|San Marinas|San Marino
Ватикан|Ватыкан|Ватикан|Watykan|Vatican City|Vatikanstadt|Vatican|Ciudad del Vaticano|Città del Vaticano|Vatikanas|Vatikan
Испания|Іспанія|Іспанія|Hiszpania|Spain|Spanien|Espagne|España|Spagna|Ispanija|İspanya
Франция|Францыя|Франція|Francja|France|Frankreich|France|Francia|Francia|Prancūzija|Fransa
Мальта|Мальта|Мальта|Malta|Malta|Malta|Malte|Malta|Malta|Malta|Malta
Швейцария|Швейцарыя|Швейцарія|Szwajcaria|Switzerland|Schweiz|Suisse|Suiza|Svizzera|Šveicarija|İsviçre
Андорра|Андора|Андорра|Andora|Andorra|Andorra|Andorre|Andorra|Andorra|Andora|Andorra
Монако|Манака|Монако|Monako|Monaco|Monaco|Monaco|Mónaco|Monaco|Monakas|Monako
Лихтенштейн|Ліхтэнштэйн|Ліхтенштейн|Liechtenstein|Liechtenstein|Liechtenstein|Liechtenstein|Liechtenstein|Liechtenstein|Lichtenšteinas|Lihtenştayn
Люксембург|Люксембург|Люксембург|Luksemburg|Luxembourg|Luxemburg|Luxembourg|Luxemburgo|Lussemburgo|Liuksemburgas|Lüksemburg
Бельгия|Бельгія|Бельгія|Belgia|Belgium|Belgien|Belgique|Bélgica|Belgio|Belgija|Belçika
Нидерланды|Нідэрланды|Нідерланди|Holandia|Netherlands|Niederlande|Pays-Bas|Países Bajos|Paesi Bassi|Nyderlandai|Hollanda
Въезд в Азербайджан по суше сейчас закрыт для пассажиров. Туда можно только самолётом или поездом из Тбилиси.|Уезд у Азербайджан па сушы зараз закрыты для пасажыраў. Туды можна толькі самалётам або цягніком з Тбілісі.|В’їзд до Азербайджану суходолом зараз закритий для пасажирів. Туди можна лише літаком або потягом із Тбілісі.|Wjazd lądem do Azerbejdżanu jest teraz zamknięty dla podróżnych. Można tylko samolotem lub pociągiem z Tbilisi.|Azerbaijan’s land borders are closed to passengers. Go by plane, or by train from Tbilisi.|Die Landgrenzen Aserbaidschans sind für Reisende geschlossen. Nur per Flugzeug oder Zug aus Tiflis.|Les frontières terrestres de l’Azerbaïdjan sont fermées aux passagers. Seulement en avion ou en train depuis Tbilissi.|Las fronteras terrestres de Azerbaiyán están cerradas para pasajeros. Solo en avión o en tren desde Tiflis.|I confini terrestri dell’Azerbaigian sono chiusi ai passeggeri. Solo in aereo o in treno da Tbilisi.|Azerbaidžano sausumos sienos keleiviams uždarytos. Tik lėktuvu arba traukiniu iš Tbilisio.|Azerbaycan’ın kara sınırları yolculara kapalı. Yalnızca uçakla veya Tiflis’ten trenle.
Достопримечательности|Славутасці|Пам’ятки|Zabytki|Sights|Sehenswertes|À voir|Lugares|Da vedere|Lankytinos vietos|Gezilecek yerler
Остановки|Прыпынкі|Зупинки|Przystanki|Stops|Haltestellen|Arrêts|Paradas|Fermate|Stotelės|Duraklar
Магазины|Крамы|Магазини|Sklepy|Shops|Geschäfte|Magasins|Tiendas|Negozi|Parduotuvės|Mağazalar
Места|Месцы|Місця|Miejsca|Places|Orte|Lieux|Sitios|Luoghi|Vietos|Yerler
Недавние|Нядаўнія|Нещодавні|Ostatnie|Recent|Zuletzt|Récents|Recientes|Recenti|Neseniai|Son aramalar
Очистить|Ачысціць|Очистити|Wyczyść|Clear|Löschen|Effacer|Borrar|Cancella|Išvalyti|Temizle
Города и страны|Гарады і краіны|Міста й країни|Miasta i kraje|Cities and countries|Städte und Länder|Villes et pays|Ciudades y países|Città e paesi|Miestai ir šalys|Şehirler ve ülkeler
Найду центр, где есть всё сразу|Знайду цэнтр, дзе ёсць усё адразу|Знайду центр, де є все одразу|Znajdę centrum, gdzie jest wszystko|Finds a mall that has them all|Findet ein Center mit allem|Trouve un centre avec tout|Encuentra un centro con todo|Trova un centro con tutto|Rasiu centrą, kur yra viskas|Hepsinin olduğu merkezi bulur
Найти адрес|Знайсці адрас|Знайти адресу|Znajdź adres|Find an address|Adresse suchen|Chercher une adresse|Buscar dirección|Cerca indirizzo|Rasti adresą|Adres bul
Выбрать на карте|Выбраць на карце|Вибрати на карті|Wybierz na mapie|Choose on the map|Auf der Karte wählen|Choisir sur la carte|Elegir en el mapa|Scegli sulla mappa|Pasirinkti žemėlapyje|Haritadan seç
Нажми на нужное место на карте.|Націсні на патрэбнае месца на карце.|Натисни на потрібне місце на карті.|Dotknij miejsca na mapie.|Tap the place on the map.|Tippe auf den Ort auf der Karte.|Touche le lieu sur la carte.|Toca el lugar en el mapa.|Tocca il luogo sulla mappa.|Paliesk vietą žemėlapyje.|Haritada yere dokun.
Добавить|Дадаць|Додати|Dodaj|Add|Hinzufügen|Ajouter|Añadir|Aggiungi|Pridėti|Ekle
Маршрут|Маршрут|Маршрут|Trasa|Directions|Route|Itinéraire|Ruta|Percorso|Maršrutas|Yol tarifi
Готово. Нажми на значок, и построю маршрут.|Гатова. Націсні на значок, і пабудую маршрут.|Готово. Натисни на значок, і побудую маршрут.|Gotowe. Dotknij ikony, a wyznaczę trasę.|Done. Tap the icon for directions.|Fertig. Tippe auf das Symbol für die Route.|C’est fait. Touche l’icône pour l’itinéraire.|Listo. Toca el icono para la ruta.|Fatto. Tocca l’icona per il percorso.|Atlikta. Paliesk piktogramą maršrutui.|Tamam. Yol tarifi için simgeye dokun.
Интересное|Цікавае|Цікаве|Atrakcje|Sights|Sehenswert|À voir|Qué ver|Da vedere|Ką pamatyti|Gezilecek
О городе: {0}|Пра горад: {0}|Про місто: {0}|O mieście: {0}|About {0}|Über {0}|À propos : {0}|Sobre {0}|Info su {0}|Apie {0}|{0} hakkında
Читать дальше|Чытаць далей|Читати далі|Czytaj dalej|Read more|Weiterlesen|Lire la suite|Leer más|Leggi tutto|Skaityti toliau|Devamını oku
Показать на карте|Паказаць на карце|Показати на карті|Pokaż na mapie|Show on map|Auf der Karte|Voir sur la carte|Ver en el mapa|Mostra sulla mappa|Rodyti žemėlapyje|Haritada göster
Население|Насельніцтва|Населення|Ludność|Population|Einwohner|Population|Población|Popolazione|Gyventojai|Nüfus
Площадь|Плошча|Площа|Powierzchnia|Area|Fläche|Superficie|Superficie|Superficie|Plotas|Yüzölçümü
Плотность|Шчыльнасць|Густота|Gęstość|Density|Dichte|Densité|Densidad|Densità|Tankis|Yoğunluk
человек на км²|чалавек на км²|осіб на км²|osób na km²|people per km²|Einwohner pro km²|hab. au km²|hab. por km²|abitanti per km²|gyventojų km²|kişi/km²
человек на миль²|чалавек на міль²|осіб на миль²|osób na milę²|people per sq mi|Einwohner pro mi²|hab. au mi²|hab. por mi²|abitanti per mi²|gyventojų mi²|kişi/mil²
Высота|Вышыня|Висота|Wysokość|Elevation|Höhe|Altitude|Altitud|Altitudine|Aukštis|Rakım
Местное время|Мясцовы час|Місцевий час|Czas lokalny|Local time|Ortszeit|Heure locale|Hora local|Ora locale|Vietos laikas|Yerel saat
сегодня {0}…{1}|сёння {0}…{1}|сьогодні {0}…{1}|dziś {0}…{1}|today {0}…{1}|heute {0}…{1}|aujourd’hui {0}…{1}|hoy {0}…{1}|oggi {0}…{1}|šiandien {0}…{1}|bugün {0}…{1}
км²|км²|км²|km²|km²|km²|km²|km²|km²|km²|km²
миль²|міль²|миль²|mil²|sq mi|mi²|mi²|mi²|mi²|mi²|mil²
Источник|Крыніца|Джерело|Źródło|Source|Quelle|Source|Fuente|Fonte|Šaltinis|Kaynak
Википедия|Вікіпедыя|Вікіпедія|Wikipedia|Wikipedia|Wikipedia|Wikipédia|Wikipedia|Wikipedia|Vikipedija|Vikipedi
автор фото|аўтар фота|автор фото|autor zdjęcia|photo credit|Bildnachweis|crédit photo|autor de la foto|autore della foto|nuotraukos autorius|fotoğraf sahibi
Описания этого места пока нет.|Апісання гэтага месца пакуль няма.|Опису цього місця поки немає.|Nie ma jeszcze opisu tego miejsca.|No description of this place yet.|Zu diesem Ort gibt es noch keine Beschreibung.|Pas encore de description de ce lieu.|Aún no hay descripción de este lugar.|Non c’è ancora una descrizione di questo luogo.|Šios vietos aprašymo dar nėra.|Bu yer için henüz açıklama yok.
Описание не загрузилось. Проверь интернет.|Апісанне не загрузілася. Правер інтэрнэт.|Опис не завантажився. Перевір інтернет.|Opis się nie wczytał. Sprawdź internet.|The description did not load. Check your internet.|Die Beschreibung wurde nicht geladen. Prüfe das Internet.|La description n’a pas chargé. Vérifie ta connexion.|La descripción no se cargó. Revisa tu conexión.|La descrizione non si è caricata. Controlla la connessione.|Aprašymas neįkeltas. Patikrink internetą.|Açıklama yüklenmedi. İnternetini kontrol et.
Торговые центры|Гандлёвыя цэнтры|Торгові центри|Centra handlowe|Shopping centres|Einkaufszentren|Centres commerciaux|Centros comerciales|Centri commerciali|Prekybos centrai|Alışveriş merkezleri
Открытый код и связь|Адкрыты код і сувязь|Відкритий код і зв’язок|Otwarty kod i kontakt|Open source and contact|Quellcode und Kontakt|Code source et contact|Código abierto y contacto|Codice aperto e contatti|Atviras kodas ir kontaktai|Açık kaynak ve iletişim
Все магазины {0}|Усе крамы {0}|Усі магазини {0}|Wszystkie sklepy {0}|All {0} stores|Alle {0}-Filialen|Tous les magasins {0}|Todas las tiendas {0}|Tutti i negozi {0}|Visos {0} parduotuvės|Tüm {0} mağazaları
Адреса и торговые центры|Адрасы і гандлёвыя цэнтры|Адреси й торгові центри|Adresy i centra handlowe|Addresses and shopping centres|Adressen und Einkaufszentren|Adresses et centres commerciaux|Direcciones y centros comerciales|Indirizzi e centri commerciali|Adresai ir prekybos centrai|Adresler ve AVM’ler
Рядом|Побач|Поруч|W pobliżu|Nearby|In der Nähe|À proximité|Cerca|Vicino|Netoliese|Yakında
Вся страна|Уся краіна|Уся країна|Cały kraj|Whole country|Ganzes Land|Tout le pays|Todo el país|Tutto il paese|Visa šalis|Tüm ülke
Город или улица|Горад або вуліца|Місто або вулиця|Miasto lub ulica|City or street|Stadt oder Straße|Ville ou rue|Ciudad o calle|Città o via|Miestas ar gatvė|Şehir veya sokak
Найдено: {0}|Знойдзена: {0}|Знайдено: {0}|Znaleziono: {0}|Found: {0}|Gefunden: {0}|Trouvés : {0}|Encontradas: {0}|Trovati: {0}|Rasta: {0}|Bulunan: {0}
Показаны ближайшие: {0}|Паказаны бліжэйшыя: {0}|Показано найближчі: {0}|Najbliższe: {0}|Showing nearest: {0}|Die nächsten: {0}|Les plus proches : {0}|Las más cercanas: {0}|I più vicini: {0}|Artimiausios: {0}|En yakınlar: {0}
Здесь таких магазинов не нашлось.|Тут такіх крамаў не знайшлося.|Тут таких магазинів не знайшлося.|Nie znaleziono tu takich sklepów.|No such stores found here.|Hier wurden keine solchen Geschäfte gefunden.|Aucun magasin de ce type ici.|No se encontraron tiendas aquí.|Nessun negozio trovato qui.|Tokių parduotuvių čia nerasta.|Burada böyle mağaza bulunamadı.
Открыто до {0}|Адкрыта да {0}|Відчинено до {0}|Otwarte do {0}|Open until {0}|Geöffnet bis {0}|Ouvert jusqu’à {0}|Abierto hasta las {0}|Aperto fino alle {0}|Dirba iki {0}|{0} saatine kadar açık
Открыто круглосуточно|Адкрыта кругласутачна|Відчинено цілодобово|Otwarte całą dobę|Open 24 hours|Rund um die Uhr geöffnet|Ouvert 24 h/24|Abierto 24 horas|Aperto 24 ore|Dirba visą parą|24 saat açık
Скоро закроется, в {0}|Хутка зачыніцца, у {0}|Скоро зачиниться, о {0}|Wkrótce zamknięcie, o {0}|Closes soon, at {0}|Schließt bald, um {0}|Ferme bientôt, à {0}|Cierra pronto, a las {0}|Chiude presto, alle {0}|Greitai užsidarys, {0}|Yakında kapanıyor, {0}
Закрыто|Зачынена|Зачинено|Zamknięte|Closed|Geschlossen|Fermé|Cerrado|Chiuso|Uždaryta|Kapalı
Закрыто, откроется в {0}|Зачынена, адчыніцца ў {0}|Зачинено, відчиниться о {0}|Zamknięte, otwarcie o {0}|Closed, opens at {0}|Geschlossen, öffnet um {0}|Fermé, ouvre à {0}|Cerrado, abre a las {0}|Chiuso, apre alle {0}|Uždaryta, atsidarys {0}|Kapalı, açılış {0}
Закрыто до завтра, {0}|Зачынена да заўтра, {0}|Зачинено до завтра, {0}|Zamknięte do jutra, {0}|Closed until tomorrow, {0}|Geschlossen bis morgen, {0}|Fermé jusqu’à demain, {0}|Cerrado hasta mañana, {0}|Chiuso fino a domani, {0}|Uždaryta iki rytojaus, {0}|Yarına kadar kapalı, {0}
Закрыто, откроется: {0}|Зачынена, адчыніцца: {0}|Зачинено, відчиниться: {0}|Zamknięte, otwarcie: {0}|Closed, opens {0}|Geschlossen, öffnet {0}|Fermé, ouvre {0}|Cerrado, abre {0}|Chiuso, apre {0}|Uždaryta, atsidarys {0}|Kapalı, açılış: {0}
Скорее всего закрыто|Хутчэй за ўсё зачынена|Найімовірніше зачинено|Prawdopodobnie zamknięte|Probably closed|Wahrscheinlich geschlossen|Probablement fermé|Probablemente cerrado|Probabilmente chiuso|Greičiausiai uždaryta|Büyük olasılıkla kapalı
В Польше сегодня неторговое воскресенье|У Польшчы сёння негандлёвая нядзеля|У Польщі сьогодні неторгова неділя|Dziś niedziela niehandlowa|Shops in Poland are closed this Sunday|Heute verkaufsfreier Sonntag in Polen|Dimanche sans commerce en Pologne|Hoy es domingo sin comercio en Polonia|Oggi in Polonia domenica senza negozi|Šiandien Lenkijoje neprekybinis sekmadienis|Bugün Polonya’da mağazalar kapalı
Сегодня праздник, часы могут быть другими|Сёння свята, гадзіны могуць быць іншымі|Сьогодні свято, години можуть бути іншими|Dziś święto, godziny mogą być inne|Holiday today, hours may differ|Heute Feiertag, Zeiten können abweichen|Jour férié, horaires possiblement différents|Hoy es festivo, el horario puede variar|Oggi festivo, gli orari possono variare|Šiandien šventė, laikas gali skirtis|Bugün tatil, saatler farklı olabilir
Сегодня могут закрыться раньше|Сёння могуць зачыніцца раней|Сьогодні можуть зачинитися раніше|Dziś mogą zamknąć wcześniej|May close earlier today|Heute evtl. früher geschlossen|Peut fermer plus tôt aujourd’hui|Hoy puede cerrar antes|Oggi potrebbe chiudere prima|Šiandien gali užsidaryti anksčiau|Bugün erken kapanabilir
Граница|Мяжа|Кордон|Granica|Border|Grenze|Frontière|Frontera|Confine|Siena|Sınır
Очереди сейчас|Чэргі зараз|Черги зараз|Kolejki teraz|Queues now|Wartezeiten jetzt|Files d’attente|Colas ahora|Code adesso|Eilės dabar|Şu anki kuyruklar
Очереди на выезде из Польши для легковых|Чэргі на выездзе з Польшчы для легкавых|Черги на виїзді з Польщі для легкових|Kolejki na wyjeździe z Polski, auta osobowe|Queues leaving Poland, cars|Wartezeiten bei Ausreise aus Polen, Pkw|Attente en sortie de Pologne, voitures|Colas al salir de Polonia, coches|Code in uscita dalla Polonia, auto|Eilės išvykstant iš Lenkijos, automobiliai|Polonya çıkışında kuyruklar, otomobil
Очередь {0}|Чарга {0}|Черга {0}|Kolejka {0}|Queue {0}|Wartezeit {0}|Attente {0}|Cola {0}|Coda {0}|Eilė {0}|Kuyruk {0}
Без очереди|Без чаргі|Без черги|Bez kolejki|No queue|Keine Wartezeit|Sans attente|Sin cola|Nessuna coda|Be eilės|Kuyruk yok
Нет данных|Няма даных|Немає даних|Brak danych|No data|Keine Daten|Pas de données|Sin datos|Nessun dato|Nėra duomenų|Veri yok
данные на {0}|даныя на {0}|дані на {0}|dane z {0}|as of {0}|Stand {0}|données de {0}|datos de las {0}|dati delle {0}|duomenys {0}|saat {0} itibarıyla
Другие переходы|Іншыя пераходы|Інші переходи|Inne przejścia|Other crossings|Andere Übergänge|Autres passages|Otros pasos|Altri valichi|Kiti perėjimai|Diğer kapılar
Карты без интернета|Карты без інтэрнэту|Карти без інтернету|Mapy offline|Offline maps|Offline-Karten|Cartes hors ligne|Mapas sin conexión|Mappe offline|Žemėlapiai be interneto|Çevrimdışı haritalar
Скачать город|Спампаваць горад|Завантажити місто|Pobierz miasto|Download a city|Stadt laden|Télécharger une ville|Descargar ciudad|Scarica città|Atsisiųsti miestą|Şehir indir
Скачать для офлайна|Спампаваць для афлайну|Завантажити для офлайну|Pobierz do użytku offline|Download for offline use|Für offline laden|Télécharger pour hors ligne|Descargar para usar sin conexión|Scarica per l’uso offline|Atsisiųsti naudoti be interneto|Çevrimdışı kullanım için indir
Скачать: {0}|Спампаваць: {0}|Завантажити: {0}|Pobierz: {0}|Download: {0}|Laden: {0}|Télécharger : {0}|Descargar: {0}|Scarica: {0}|Atsisiųsti: {0}|İndir: {0}
Скачиваю… {0}%|Спампоўваю… {0}%|Завантажую… {0}%|Pobieram… {0}%|Downloading… {0}%|Lade… {0} %|Téléchargement… {0} %|Descargando… {0} %|Scarico… {0}%|Siunčiama… {0} %|İndiriliyor… %{0}
Скачано, обновить|Спампавана, абнавіць|Завантажено, оновити|Pobrano, odśwież|Downloaded, update|Geladen, aktualisieren|Téléchargé, mettre à jour|Descargado, actualizar|Scaricata, aggiorna|Atsisiųsta, atnaujinti|İndirildi, güncelle
{0}: карта скачана, работает без интернета|{0}: карта спампавана, працуе без інтэрнэту|{0}: карту завантажено, працює без інтернету|{0}: mapa pobrana, działa offline|{0}: map saved, works offline|{0}: Karte geladen, funktioniert offline|{0} : carte téléchargée, utilisable hors ligne|{0}: mapa descargado, funciona sin conexión|{0}: mappa scaricata, funziona offline|{0}: žemėlapis atsisiųstas, veikia be interneto|{0}: harita indirildi, çevrimdışı çalışır
Карта не скачалась. Проверь интернет и попробуй ещё раз.|Карта не спампавалася. Правер інтэрнэт і паспрабуй яшчэ раз.|Карта не завантажилася. Перевір інтернет і спробуй ще раз.|Mapa się nie pobrała. Sprawdź internet i spróbuj ponownie.|The map did not download. Check your internet and try again.|Karte nicht geladen. Prüfe das Internet und versuche es erneut.|La carte n’a pas été téléchargée. Vérifie ta connexion et réessaie.|El mapa no se descargó. Revisa la conexión e inténtalo de nuevo.|Mappa non scaricata. Controlla la connessione e riprova.|Žemėlapis neatsisiųstas. Patikrink internetą ir bandyk dar kartą.|Harita indirilemedi. İnterneti kontrol edip tekrar dene.
На телефоне не хватает места для карты.|На тэлефоне не хапае месца для карты.|На телефоні бракує місця для карти.|Za mało miejsca w telefonie na mapę.|Not enough storage for the map.|Nicht genug Speicher für die Karte.|Pas assez d’espace pour la carte.|No hay espacio suficiente para el mapa.|Spazio insufficiente per la mappa.|Telefone trūksta vietos žemėlapiui.|Harita için yeterli alan yok.
Без интернета: маршрут по скачанной карте|Без інтэрнэту: маршрут па спампаванай карце|Без інтернету: маршрут за завантаженою картою|Offline: trasa z pobranej mapy|Offline: route from the saved map|Offline: Route aus der geladenen Karte|Hors ligne : itinéraire de la carte téléchargée|Sin conexión: ruta del mapa descargado|Offline: percorso dalla mappa scaricata|Be interneto: maršrutas iš atsisiųsto žemėlapio|Çevrimdışı: indirilen haritadan rota
Карта, поиск и маршруты будут работать без сети. Транспорту, пробкам и погоде интернет нужен.|Карта, пошук і маршруты будуць працаваць без сеткі. Транспарту, заторам і надвор’ю інтэрнэт патрэбны.|Карта, пошук і маршрути працюватимуть без мережі. Транспорту, заторам і погоді інтернет потрібен.|Mapa, wyszukiwanie i trasy działają bez sieci. Komunikacja, korki i pogoda wymagają internetu.|Map, search and routes work offline. Transit, traffic and weather need internet.|Karte, Suche und Routen gehen offline. ÖPNV, Verkehr und Wetter brauchen Internet.|Carte, recherche et itinéraires hors ligne. Transports, trafic et météo nécessitent Internet.|Mapa, búsqueda y rutas sin conexión. Transporte, tráfico y tiempo necesitan internet.|Mappa, ricerca e percorsi offline. Trasporti, traffico e meteo richiedono internet.|Žemėlapis, paieška ir maršrutai veiks be tinklo. Transportui, spūstims ir orams reikia interneto.|Harita, arama ve rotalar çevrimdışı çalışır. Toplu taşıma, trafik ve hava için internet gerekir.
до 46 МБ, лучше по Wi-Fi|да 46 МБ, лепш па Wi-Fi|до 46 МБ, краще через Wi-Fi|do 46 MB, najlepiej przez Wi-Fi|up to 46 MB, Wi-Fi recommended|bis 46 MB, am besten per WLAN|jusqu’à 46 Mo, Wi-Fi conseillé|hasta 46 MB, mejor con Wi-Fi|fino a 46 MB, meglio in Wi-Fi|iki 46 MB, geriau per Wi-Fi|en fazla 46 MB, Wi-Fi önerilir
до {0} от центра|да {0} ад цэнтра|до {0} від центру|do {0} od centrum|up to {0} from the centre|bis {0} vom Zentrum|jusqu’à {0} du centre|hasta {0} del centro|fino a {0} dal centro|iki {0} nuo centro|merkezden {0} uzağa kadar
МБ|МБ|МБ|MB|MB|MB|Mo|MB|MB|MB|MB
Удалить {0}|Выдаліць {0}|Видалити {0}|Usuń {0}|Delete {0}|{0} löschen|Supprimer {0}|Eliminar {0}|Elimina {0}|Ištrinti {0}|{0} sil
Другой город можно скачать из его карточки.|Іншы горад можна спампаваць з яго карткі.|Інше місто можна завантажити з його картки.|Inne miasto pobierzesz z jego karty.|Download other cities from their cards.|Andere Städte lädst du über ihre Karte.|Télécharge une autre ville depuis sa fiche.|Descarga otra ciudad desde su ficha.|Scarica un’altra città dalla sua scheda.|Kitą miestą atsisiųsi iš jo kortelės.|Başka bir şehri kendi kartından indirebilirsin.
Улица|Вуліца|Вулиця|Ulica|Street|Straße|Rue|Calle|Via|Gatvė|Sokak
Польша|Польшча|Польща|Polska|Poland|Polen|Pologne|Polonia|Polonia|Lenkija|Polonya
есть расписание|ёсць расклад|є розклад|jest rozkład|timetable available|mit Fahrplan|horaires disponibles|con horarios|con orari|yra tvarkaraštis|tarife var
Такого города в списке нет.|Такога горада ў спісе няма.|Такого міста в списку немає.|Nie ma takiego miasta na liście.|No such city in the list.|Diese Stadt ist nicht in der Liste.|Cette ville n’est pas dans la liste.|Esa ciudad no está en la lista.|Questa città non è nell’elenco.|Tokio miesto sąraše nėra.|Listede böyle şehir yok.
Ничего не нашлось. Попробуй другое название.|Нічога не знайшлося. Паспрабуй іншую назву.|Нічого не знайшлося. Спробуй іншу назву.|Nic nie znaleziono. Spróbuj innej nazwy.|Nothing found. Try another name.|Nichts gefunden. Versuch einen anderen Namen.|Rien trouvé. Essaie un autre nom.|No se encontró nada. Prueba otro nombre.|Nessun risultato. Prova un altro nome.|Nieko nerasta. Bandyk kitą pavadinimą.|Bulunamadı. Başka bir ad dene.
Здесь пока нет открытого расписания. Попробуй пешком или на машине.|Тут пакуль няма адкрытага раскладу. Паспрабуй пешшу або на машыне.|Тут поки немає відкритого розкладу. Спробуй пішки або машиною.|Tu nie ma jeszcze otwartego rozkładu. Spróbuj pieszo lub autem.|No open timetable here yet. Try walking or driving.|Hier gibt es noch keinen offenen Fahrplan. Versuch es zu Fuß oder mit dem Auto.|Pas encore d’horaires ouverts ici. Essaie à pied ou en voiture.|Aquí aún no hay horarios abiertos. Prueba a pie o en coche.|Qui non ci sono ancora orari aperti. Prova a piedi o in auto.|Čia dar nėra atviro tvarkaraščio. Bandyk pėsčiomis ar automobiliu.|Burada henüz açık tarife yok. Yürümeyi veya arabayı dene.
Областные центры|Абласныя цэнтры|Обласні центри|Miasta wojewódzkie|Regional capitals|Regionalhauptstädte|Capitales régionales|Capitales regionales|Capoluoghi|Regionų centrai|Bölge merkezleri
Подобрать торговый центр по списку магазинов|Падабраць гандлёвы цэнтр па спісе крам|Підібрати торговий центр за списком магазинів|Dobierz galerię do listy sklepów|Find a mall for a list of shops|Einkaufszentrum für eine Liste finden|Trouver un centre pour une liste de magasins|Buscar centro para una lista de tiendas|Trova un centro per una lista di negozi|Rasti centrą pagal parduotuvių sąrašą|Mağaza listesine göre AVM bul
Список магазинов|Спіс крам|Список магазинів|Lista sklepów|Shop list|Einkaufsliste|Liste de magasins|Lista de tiendas|Lista negozi|Parduotuvių sąrašas|Mağaza listesi
Добавь магазины, и найду, где есть все сразу.|Дадай крамы, і знайду, дзе ёсць усе адразу.|Додай магазини, і знайду, де є всі одразу.|Dodaj sklepy, a znajdę miejsce, gdzie są wszystkie.|Add shops and I’ll find where they all are.|Füge Geschäfte hinzu, ich finde, wo es alle gibt.|Ajoute des magasins, je trouve où ils sont tous.|Añade tiendas y busco dónde están todas.|Aggiungi negozi e trovo dove ci sono tutti.|Pridėk parduotuves, rasiu, kur yra visos.|Mağazaları ekle, hepsinin olduğu yeri bulayım.
Добавить магазин|Дадаць краму|Додати магазин|Dodaj sklep|Add a shop|Geschäft hinzufügen|Ajouter un magasin|Añadir tienda|Aggiungi negozio|Pridėti parduotuvę|Mağaza ekle
Убрать {0}|Прыбраць {0}|Прибрати {0}|Usuń {0}|Remove {0}|{0} entfernen|Retirer {0}|Quitar {0}|Rimuovi {0}|Pašalinti {0}|{0} kaldır
В торговых центрах рядом такого магазина нет.|У гандлёвых цэнтрах побач такой крамы няма.|У торгових центрах поруч такого магазину немає.|W pobliskich galeriach nie ma takiego sklepu.|No such shop in nearby malls.|Dieses Geschäft gibt es in den Zentren hier nicht.|Pas de tel magasin dans les centres proches.|No hay esa tienda en los centros cercanos.|Nessun negozio simile nei centri vicini.|Artimiausiuose centruose tokios parduotuvės nėra.|Yakındaki AVM’lerde böyle mağaza yok.
Например: Zara, Rossmann, Empik.|Напрыклад: Zara, Rossmann, Empik.|Наприклад: Zara, Rossmann, Empik.|Na przykład: Zara, Rossmann, Empik.|For example: Zara, Rossmann, Empik.|Zum Beispiel: Zara, Rossmann, Empik.|Par exemple : Zara, Rossmann, Empik.|Por ejemplo: Zara, Rossmann, Empik.|Per esempio: Zara, Rossmann, Empik.|Pavyzdžiui: Zara, Rossmann, Empik.|Örneğin: Zara, Rossmann, Empik.
Всё есть рядом|Усё ёсць побач|Усе є поруч|Wszystko blisko siebie|Everything close together|Alles nah beieinander|Tout est à côté|Todo está cerca|Tutto vicino|Viskas netoliese|Hepsi yakında
Здесь есть всё|Тут ёсць усё|Тут є все|Tu jest wszystko|Everything is here|Hier gibt es alles|Tout est ici|Aquí está todo|Qui c’è tutto|Čia yra viskas|Hepsi burada
Есть {0} из {1}|Ёсць {0} з {1}|Є {0} з {1}|Jest {0} z {1}|{0} of {1} available|{0} von {1} vorhanden|{0} sur {1} présents|Hay {0} de {1}|{0} su {1} presenti|Yra {0} iš {1}|{1} mağazadan {0} tanesi var
Нет: {0}|Няма: {0}|Немає: {0}|Brak: {0}|Missing: {0}|Fehlt: {0}|Manque : {0}|Falta: {0}|Manca: {0}|Nėra: {0}|Yok: {0}
Найти, где есть всё|Знайсці, дзе ёсць усё|Знайти, де є все|Znajdź, gdzie jest wszystko|Find where it all is|Finden, wo es alles gibt|Trouver où tout est|Buscar dónde está todo|Trova dove c’è tutto|Rasti, kur yra viskas|Hepsinin olduğu yeri bul
Другие города|Іншыя гарады|Інші міста|Inne miasta|Other cities|Andere Städte|Autres villes|Otras ciudades|Altre città|Kiti miestai|Diğer şehirler`.split('\n').map(r => { const w = r.split('|'); return [w[0], w]; }));
// Перевод фразы; {0}, {1} заменяются значениями
function T(text, ...args) {
  const w = WORDS.get(text), t = (w && w[LANGS.findIndex(x => x[0] === lang)]) || text;
  return args.length ? t.replace(/\{(\d)\}/g, (m, i) => args[i]) : t;
}
// Готовые тексты самой страницы
function translatePage() {
  document.documentElement.lang = lang;
  if (lang === 'ru') return;
  document.title = T(document.title);
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) { const n = walk.currentNode, t = n.data.trim(); if (WORDS.has(t)) n.data = n.data.replace(t, () => T(t)); }
  for (const e of document.querySelectorAll('[placeholder], [aria-label]')) for (const a of ['placeholder', 'aria-label']) if (e.hasAttribute(a)) e.setAttribute(a, T(e.getAttribute(a)));
}
const PLACE_LOCAL = ["Pałac Kultury i Nauki","Zamek Królewski","Rynek Starego Miasta","Plac Zamkowy","Pałac na Wyspie (Łazienki)","Pałac w Wilanowie","Pałac Prezydencki","Plac Piłsudskiego","Barbakan","Stadion Narodowy","Muzeum Powstania Warszawskiego","Plac Bankowy","Plac Trzech Krzyży","Plac Zbawiciela","Plac Konstytucji","Нацыянальная бібліятэка","Плошча Незалежнасці","Траецкае прадмесце","Мінская ратуша","Плошча Перамогі","Востраў слёз","Палац Рэспублікі","Вялікі тэатр","Чырвоны касцёл","Мінск-Арэна","Брама Мінска","Парк Горкага"], PLACE_EN = ["Palace of Culture and Science","Royal Castle","Old Town Market Square","Castle Square","Palace on the Isle (Łazienki)","Wilanów Palace","Presidential Palace","Piłsudski Square","Barbican","National Stadium","Warsaw Rising Museum","Bank Square","Three Crosses Square","Saviour Square","Constitution Square","National Library","Independence Square","Trinity Suburb","Minsk City Hall","Victory Square","Island of Tears","Palace of the Republic","Bolshoi Theatre","Red Church","Minsk-Arena","Gates of Minsk","Gorky Park"];
const METRO_BE = {"Каменная Горка":"Каменная Горка","Кунцевщина":"Кунцаўшчына","Спортивная":"Спартыўная","Пушкинская":"Пушкінская","Немига":"Няміга","Первомайская":"Першамайская","Пролетарская":"Пралетарская","Тракторный завод":"Трактарны завод","Автозаводская":"Аўтазаводская","Могилёвская":"Магілёўская","Партизанская":"Партызанская","Молодёжная":"Маладзёжная","Купаловская":"Купалаўская","Фрунзенская":"Фрунзенская","Вокзальная":"Вакзальная","Неморшанский Сад":"Немаршанскі сад","Слуцкий Гостинец":"Слуцкі Гасцінец","Аэродромная":"Аэрадромная","Ковальская Слобода":"Кавальская Слабада","Площадь Франтишка Богушевича":"Плошча Францішка Багушэвіча","Юбилейная площадь":"Юбілейная плошча","Институт Культуры":"Інстытут культуры","Малиновка":"Малінаўка","Петровщина":"Пятроўшчына","Михалово":"Міхалова","Грушевка":"Грушаўка","Площадь Ленина":"Плошча Леніна","Октябрьская":"Кастрычніцкая","Площадь Победы":"Плошча Перамогі","Площадь Якуба Коласа":"Плошча Якуба Коласа","Академия наук":"Акадэмія навук","Парк Челюскинцев":"Парк Чалюскінцаў","Московская":"Маскоўская","Восток":"Усход","Борисовский тракт":"Барысаўскі тракт","Уручье":"Уручча"};
const nearby = ['pl', 'be', 'uk'].includes(lang);
const placeName = (ru, i) => lang === 'ru' ? ru : (nearby && (lang !== 'pl' || i < 15) ? PLACE_LOCAL : PLACE_EN)[i] || ru;
// Белорусские названия латиницей
function latin(t) {
  const M = { а: 'a', б: 'b', в: 'v', г: 'h', д: 'd', ж: 'ž', з: 'z', і: 'i', й: 'j', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ў: 'ŭ', ф: 'f', х: 'ch', ц: 'c', ч: 'č', ш: 'š', ы: 'y', ь: '', э: 'e' }, I = { е: 'e', ё: 'o', ю: 'u', я: 'a' };
  return [...t].map((c, i) => {
    const l = c.toLowerCase(), before = (t[i - 1] || ' ').toLowerCase();
    const x = I[l] ? (/[аеёіоуыэюяўь\s'-]/.test(before) ? 'j' : 'i') + I[l] : M[l] ?? c;
    return c === l ? x : x.charAt(0).toUpperCase() + x.slice(1);
  }).join('');
}
function metroName(ru) {
  if (lang === 'ru') return ru;
  const soon = ru.endsWith(' (скоро)'), n = ru.replace(' (скоро)', ''), be = METRO_BE[n];
  return (be ? (lang === 'be' || lang === 'uk' ? be : latin(be)) : n) + (soon ? ' (' + T('скоро') + ')' : '');
}
