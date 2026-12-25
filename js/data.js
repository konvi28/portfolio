var PORTFOLIO_RELEASE = 'https://github.com/konvi28/portfolio/releases/download/v1/';
var PORTFOLIO_DRIVE = 'https://drive.google.com/drive/folders/';

window.PORTFOLIO = {
  categories: [
    { id: 'all', label: 'Усі' },
    { id: 'android', label: 'Android' },
    { id: 'windows', label: 'Windows' },
    { id: 'web', label: 'Веб' },
    { id: 'hardware', label: 'Мікроконтролери' }
  ],
  projects: [
    {
      id: 'miyrozklad',
      title: 'МійРозклад +',
      tagline: 'Табло дзвінків, розклад уроків і сигнали для школи',
      badge: 'Android · Google Play',
      categories: ['android'],
      accent: '#2dd4bf',
      cover: { type: 'image', src: 'assets/img/miyrozklad/01-tablo-temna.png', pos: 'top' },
      status: { label: 'У Google Play', tone: 'live' },
      meta: { platform: 'Android, Android TV', status: 'У Google Play', version: '1.0.34', year: '2026' },
      downloads: [
        { icon: 'play', label: 'Завантажити з Google Play', short: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.liceum28.bellboard', note: 'Безкоштовно · Android, Android TV' },
        { icon: 'download', label: 'APK 1.0.34', short: 'APK', href: PORTFOLIO_RELEASE + 'MiyRozklad-plus-1.0.34.apk', note: 'APK-файл · 64.7 МБ' }
      ],
      description: 'Flutter-застосунок для телефонів, планшетів і Android TV: великий годинник, поточний урок із таймером, розклад дзвінків і власний розклад учителя. Наприкінці уроку подає сигнал, має п\'ять тем оформлення та підходить будь-якій школі.',
      features: [
        'Табло з годинником і поточним уроком',
        'Розклад дзвінків та особистий розклад учителя',
        'Сигнали початку й кінця уроку',
        'П\'ять тем оформлення, світла і темна',
        'Окремий режим для Android TV з пультом',
        'Локальна назва закладу, без персональних даних'
      ],
      tech: ['Flutter', 'Dart', 'Firebase', 'Android TV'],
      gallery: [
        { src: 'assets/img/miyrozklad/01-tablo-temna.png', caption: 'Табло: темна тема' },
        { src: 'assets/img/miyrozklad/02-tablo-svitla.png', caption: 'Табло: світла тема' },
        { src: 'assets/img/miyrozklad/03-rozklady.png', caption: 'Розклад дзвінків' },
        { src: 'assets/img/miyrozklad/04-redaktor-dnya.png', caption: 'Редактор дня' },
        { src: 'assets/img/miyrozklad/05-temy.png', caption: 'Вибір теми' }
      ]
    },
    {
      id: 'classkombain',
      title: 'ClassKombain',
      tagline: 'Керування класом комп\'ютерів у кабінеті інформатики',
      badge: 'Windows',
      categories: ['windows'],
      accent: '#38bdf8',
      cover: { type: 'image', src: 'assets/img/classkombain/01-transliacia.png', pos: 'top' },
      status: { label: 'Актуальна версія 3.73', tone: 'active' },
      meta: { platform: 'Windows, Windows Server RDS', status: 'Активна розробка', version: '3.73', year: '2026' },
      downloads: [
        { icon: 'download', label: 'Завантажити 3.73', short: 'Завантажити', href: PORTFOLIO_DRIVE + '1SoEjSnJSy0UBO5KrHC1j7vmnIWKrv_Iv', note: 'Інсталятор · Windows · 27.3 МБ' }
      ],
      description: 'Windows-застосунок для вчителя та тихий агент для учнівських станцій. Транслює екран учителя на всі ПК, запускає програми, проводить тести й дуелі, надсилає повідомлення, блокує ігрові сайти та завершує сеанси. Працює на сервері з термінальними станціями vCloudPoint і на звичайних ПК.',
      features: [
        'Трансляція екрана вчителя на учнівські станції',
        'Запуск програм на учнівських ПК, зокрема ярликів з кореня C:\\',
        'Вбудовані тести, дуелі та чат із класом',
        'Блокування ігрових і шкідливих сайтів',
        'Безпечний режим Office і завершення сеансів учнів',
        'Приховувані вкладки й інсталятор з оновленням'
      ],
      tech: ['Python', 'PySide6', 'Windows', 'RDS'],
      gallery: [
        { src: 'assets/img/classkombain/01-transliacia.png', caption: 'Трансляція: налаштування екрана й якості' }
      ]
    },
    {
      id: 'materyk',
      title: 'Материк',
      tagline: 'Особиста бібліотека матеріалів до уроків',
      badge: 'Windows · Electron',
      categories: ['windows'],
      accent: '#818cf8',
      cover: { type: 'image', src: 'assets/img/materyk/01-materialy.png', pos: 'top' },
      status: { label: 'Версія 3.7.5', tone: 'done' },
      meta: { platform: 'Windows (Electron)', status: 'Готовий до роботи', version: '3.7.5', year: '2026' },
      downloads: [
        { icon: 'download', label: 'Завантажити 3.7.5', short: 'Завантажити', href: PORTFOLIO_DRIVE + '1mS2b_nwnC1UQ2ZUiIoosSTTA_rJawUG3', note: 'Інсталятор · Windows · 113.3 МБ' }
      ],
      description: 'Настільна Electron-програма для навчальних матеріалів: теми за класами, пошук, ZIP-архіви, автоматичний розбір архівів із теки «Вхідні», планування тем із календарного плану, домашнє завдання з розкладу та синхронізація через WebDAV (Koofr). Колега може підключитися по ключу.',
      features: [
        'Бібліотека тем для 2–11 класів із пошуком і фільтром',
        'Автоматичний імпорт ZIP, RAR і 7z із теки «Вхідні»',
        'Звіт імпорту та ручний розбір недоданих файлів',
        'Вкладка «Планування» з календарного плану',
        '«Домашнє завдання» з розкладу в нотатки тем',
        'Синхронізація WebDAV і вхід для колег по ключу'
      ],
      tech: ['Electron', 'Node.js', 'WebDAV', 'JavaScript'],
      gallery: [
        { src: 'assets/img/materyk/01-materialy.png', caption: 'Матеріали: теми за класами' },
        { src: 'assets/img/materyk/02-tema.png', caption: 'Тема: файли, коментарі та посилання' },
        { src: 'assets/img/materyk/03-pidhotovka.png', caption: 'Підготовка до уроку за календарем' },
        { src: 'assets/img/materyk/04-rozklad.png', caption: 'Розклад: уроки й матеріали на день' },
        { src: 'assets/img/materyk/05-redaktor.png', caption: 'Редактор тем' }
      ]
    },
    {
      id: 'pcstatus',
      title: 'PC-Status',
      tagline: 'Старий Samsung S7 як завжди увімкнена панель стану ПК',
      badge: 'Android · Windows',
      categories: ['android', 'windows'],
      accent: '#7dd3fc',
      cover: { type: 'image', src: 'assets/img/pcstatus/weather.jpg', pos: 'center' },
      status: { label: 'Версія 1.10', tone: 'done' },
      meta: { platform: 'Android-кіоск + Python-сервер', status: 'Працює щодня', version: '1.10', year: '2026' },
      downloads: [
        { icon: 'download', label: 'Завантажити 1.10', short: 'Завантажити', href: PORTFOLIO_DRIVE + '1eSyp3OeHBu-Ks8lia1oZ2J2Hm5uIvfms', note: 'ZIP · сервер для ПК + APK · 44 КБ' }
      ],
      description: 'Дві частини: Python-сервер на ПК збирає CPU, RAM, GPU, диски, мережу, процеси й погоду, а Android-лаунчер перетворює телефон на кіоск-панель, яка вмикається сама після перезавантаження. З телефона можна дивитися MJPEG-трансляцію екрана або окремого вікна ПК і керувати ним дотиками.',
      features: [
        'Дашборд у реальному часі: CPU, RAM, GPU, диски, мережа',
        'Погода для Обарова від Open-Meteo',
        'MJPEG-трансляція екрана або вибраного вікна',
        'Керування кліками й прокруткою дотиками з телефона',
        'Кіоск-лаунчер з автозапуском після перезавантаження',
        'Камера й мікрофон телефона як DroidCam'
      ],
      tech: ['Python', 'psutil', 'Android', 'MJPEG', 'SSE'],
      gallery: [
        { src: 'assets/img/pcstatus/weather.jpg', caption: 'Панель стану ПК' },
        { src: 'assets/img/pcstatus/window.jpg', caption: 'Трансляція вікна ПК' },
        { src: 'assets/img/pcstatus/scroll.jpg', caption: 'Керування прокруткою' },
        { src: 'assets/img/pcstatus/cam.jpg', caption: 'Камера телефона' },
        { src: 'assets/img/pcstatus/gpu.jpg', caption: 'GPU і процеси' }
      ]
    },
    {
      id: 'haracterusrun',
      title: 'HaracterusRun',
      tagline: 'Біг і прогулянки кільцевими маршрутами під характер',
      badge: 'Android',
      categories: ['android'],
      accent: '#60a5fa',
      cover: { type: 'image', src: 'assets/img/haracterusrun/01-holovnyi.jpg', pos: 'top' },
      status: { label: 'Версія 1.0.14', tone: 'active' },
      meta: { platform: 'Android, Wear OS', status: 'Активна розробка', version: '1.0.14', year: '2026' },
      downloads: [
        { icon: 'download', label: 'Завантажити 1.0.14', short: 'Завантажити', href: PORTFOLIO_DRIVE + '1b-JrXLNcWBBDc7P354eEduLrwZKaNHF2', note: 'APK · Android, Wear OS · 51.0 МБ' }
      ],
      description: 'Flutter-додаток для бігунів: будує кільцевий маршрут заданої довжини через OpenRouteService у чотирьох режимах: «Початківець», «Магістр», «На характері» та «Прогулянка». Веде GPS-трекінг, озвучує повороти українською, дублює підказки на Wear OS, рахує темп, набір висоти, пульс і калорії.',
      features: [
        'Кільцеві маршрути чотирьох режимів складності',
        'Режим прогулянки до точки на карті',
        'Голосові підказки поворотів українською',
        'Сповіщення й кнопки керування на Wear OS',
        'Пульс із Health Connect та приблизні калорії',
        'Історія пробіжок і підсумок із темпом і висотою'
      ],
      tech: ['Flutter', 'Dart', 'OpenRouteService', 'GPS', 'Wear OS'],
      gallery: [
        { src: 'assets/img/haracterusrun/01-holovnyi.jpg', caption: 'Головний екран: режим і дистанція' },
        { src: 'assets/img/haracterusrun/02-marshrut.jpg', caption: 'Маршрут «Магістр»: 4,71 км, 114 м підйому' },
        { src: 'assets/img/haracterusrun/03-bih.jpg', caption: 'Пробіжка: таймер, дистанція і темп' }
      ]
    },
    {
      id: 'screenocr',
      title: 'Текст з екрана',
      tagline: 'Розпізнавання тексту зі скріншотів і фото офлайн',
      badge: 'Windows',
      categories: ['windows'],
      accent: '#fb923c',
      cover: { type: 'image', src: 'assets/img/screenocr/01-rozpiznavannia.png', pos: 'top' },
      status: { label: 'Версія 1.4.0', tone: 'done' },
      meta: { platform: 'Windows 10/11 (64-біт)', status: 'Готовий до роботи', version: '1.4.0', year: '2026' },
      downloads: [
        { icon: 'download', label: 'Завантажити 1.4.0', short: 'Завантажити', href: PORTFOLIO_DRIVE + '1uEuXfSuoCey85NSoRI2LOtinSOGJAg8l', note: 'ZIP · Windows 10/11 · 29.5 МБ' }
      ],
      description: 'Утиліта для Windows 10/11: натискаєте Ctrl+Alt+S, виділяєте область екрана й отримуєте редагований текст. Працює без інтернету, має два рушії (PaddleOCR PP-OCRv5 і Tesseract), розпізнає українську й англійську та зберігає результат у Word (.docx) або текст.',
      features: [
        'Скріншот області гарячою клавішею Ctrl+Alt+S',
        'Робота з файлами, буфером обміну та перетягуванням',
        'PaddleOCR PP-OCRv5 і Tesseract для української',
        'Значок у треї та швидкий доступ',
        'Збереження у .docx і .txt',
        'Повністю офлайн: дані не покидають ПК'
      ],
      tech: ['C#', '.NET', 'PaddleOCR', 'Tesseract'],
      gallery: [
        { src: 'assets/img/screenocr/01-rozpiznavannia.png', caption: 'Розпізнаний текст зі скріншота' }
      ]
    },
    {
      id: 'pico',
      title: 'Pico251026',
      tagline: 'Прошивка фізичного шкільного дзвоника на Raspberry Pi Pico W',
      badge: 'Мікроконтролер',
      categories: ['hardware'],
      accent: '#34d399',
      cover: { type: 'image', src: 'assets/img/pico/01-panel.png', pos: 'top' },
      status: { label: 'Працює в ліцеї', tone: 'live' },
      meta: { platform: 'Raspberry Pi Pico W', status: 'Працює в Обарівському ліцеї', version: 'Pico251026', year: '2026' },
      downloads: [
        { icon: 'download', label: 'Завантажити прошивку', short: 'Прошивка', href: PORTFOLIO_DRIVE + '1mZBiYODErNmMdr_UOSGeCanvqVHEfnPy', note: 'ZIP · MicroPython · 44 КБ' }
      ],
      description: 'MicroPython-прошивка для Pico W, яка керує справжнім шкільним дзвоником: графік уроків, OLED-дисплей, годинник DS3231, програвач DFPlayer, дзвінки з SIM800L, перевірка повітряної тривоги, власна вебпанель і синхронізація з Firebase.',
      features: [
        'Дзвінки за тижневим розкладом',
        'OLED-екрани: годинник, меню, розклад, журнал',
        'RTC DS3231, DFPlayer, підсилювач і SIM800L',
        'Перевірка повітряної тривоги',
        'Вебпанель керування через Wi-Fi',
        'Синхронізація розкладу з Firebase'
      ],
      tech: ['MicroPython', 'Raspberry Pi Pico W', 'OLED', 'Firebase'],
      gallery: [
        { src: 'assets/img/pico/01-panel.png', caption: 'Вебпанель: дзвінки, гучність і повідомлення' },
        { src: 'assets/img/pico/02-tryvoha.png', caption: 'Повітряна тривога: вибір області' },
        { src: 'assets/img/pico/03-shablony.png', caption: 'Шаблони розкладу дзвінків' }
      ]
    },
    {
      id: 'canon',
      title: 'Canon G2410 — догляд',
      tagline: 'Догляд за друкувальною головкою принтера Canon G2410',
      badge: 'Windows',
      categories: ['windows'],
      accent: '#f87171',
      cover: { type: 'image', src: 'assets/img/canon/01-dohliad.png', pos: 'top' },
      status: { label: 'Версія 1.0.0', tone: 'done' },
      meta: { platform: 'Windows', status: 'Готовий до роботи', version: '1.0.0', year: '2026' },
      downloads: [
        { icon: 'download', label: 'Завантажити 1.0.0', short: 'Завантажити', href: PORTFOLIO_DRIVE + '1y5Y_R0-bSKiQL9mcCy7hTWXWElbhfjbb', note: 'EXE · Windows · 20.5 МБ' }
      ],
      description: 'Утиліта для Windows: знаходить принтер Canon G-серії, показує його стан і виконує чистку дюз, глибоку чистку та прокачку чорнил через офіційний Canon IJ Printer Assistant Tool. Веде журнал операцій і показує результат діагностики.',
      features: [
        'Пошук принтерів Canon і вибір пристрою',
        'Чистка дюз, глибока чистка, прокачка чорнил',
        'Запуск офіційного інструмента Canon',
        'Діагностика та журнал операцій',
        'Український інтерфейс і сповіщення'
      ],
      tech: ['Python', 'Tkinter', 'Windows'],
      gallery: [
        { src: 'assets/img/canon/01-dohliad.png', caption: 'Головне вікно: чистка дюз, глибока чистка й прокачка' }
      ]
    },
    {
      id: 'pravmir',
      title: 'PravMir',
      tagline: 'Оновлений дизайн церковної крамниці pravmir.com.ua',
      badge: 'Веб',
      categories: ['web'],
      accent: '#eab308',
      cover: { type: 'image', src: 'assets/img/pravmir/01-holovna.jpg', pos: 'top' },
      status: { label: 'Живий сайт', tone: 'live' },
      meta: { platform: 'Веб · Simpla CMS', status: 'Живий сайт', version: 'Тема PravMir', year: '2026' },
      downloads: [
        { icon: 'link', label: 'Відкрити сайт', short: 'Сайт', href: 'https://pravmir.com.ua/', note: 'pravmir.com.ua' }
      ],
      description: 'Нова тема для інтернет-магазину на Simpla CMS: сучасний адаптивний дизайн у синьо-золотих барвах, швидке завантаження, сторінка «Обране» на localStorage, згортання SEO-текстів, церковний календар і покращена адмінка українською.',
      features: [
        'Адаптивна Bootstrap-тема для Simpla CMS',
        'Сторінка «Обране» без реєстрації',
        'Церковний календар і окремі сторінки',
        'Швидке завантаження та оптимізовані стилі',
        'Українська адмінка й редактор TinyMCE 8',
        'SEO: мікророзмітка JSON-LD, мета й чисті URL'
      ],
      tech: ['PHP', 'Smarty', 'Bootstrap', 'Simpla CMS', 'nginx'],
      gallery: [
        { src: 'assets/img/pravmir/01-holovna.jpg', caption: 'Головна сторінка' },
        { src: 'assets/img/pravmir/02-kataloh.jpg', caption: 'Каталог ікон' },
        { src: 'assets/img/pravmir/03-tovar.jpg', caption: 'Сторінка товару' },
        { src: 'assets/img/pravmir/04-mobilna.jpg', caption: 'Мобільна версія' }
      ]
    }
  ]
};
