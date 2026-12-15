const github = 'https://github.com/Savchenko-olen';
const projects = [
  {
    title:'Первый сайт Ильи Савченко', tech:['HTML','CSS','JavaScript'], image:'img/01.png', url:'demos/first-site/index.html',
    demo:'https://savchenko-olen.github.io/practice1/', repository:'https://github.com/Savchenko-olen/practice1',
    text:'Сайт-визитка об Илье Савченко, его учёбе, компьютерных играх и интересе к нейросетям. На странице можно переключить тему и перейти к проектам.',
    learned:'Разметка страницы, адаптивность и обработка нажатий.', change:'Пиксельный рисунок приставки, адаптивные карточки и сохранение темы с помощью ИИ.'
  },
  {
    title:'Светлячки', tech:['HTML','CSS','JavaScript'], image:'img/02.png', url:'demos/game/index.html',
    demo:'https://savchenko-olen.github.io/practice2/', repository:'https://github.com/Savchenko-olen/practice2',
    text:'Вариант игры «Лови объект». Успейте поймать 12 светлячков, нажимая на клетки у озера. Каждый пойманный светлячок перемещается на новое место.',
    learned:'Таймер, обработка нажатий и проверка победы.', change:'Три режима времени, управление цифрами 1–9 и отдельный рекорд для каждого режима.'
  },
  {
    title:'Теплица', tech:['HTML','CSS','JavaScript','JSON'], image:'img/03.png', url:'demos/habits/index.html',
    demo:'https://savchenko-olen.github.io/practice3/', repository:'https://github.com/Savchenko-olen/practice3',
    text:'Каждая привычка добавляет лист на шкалу опыта. Можно отобрать оставшиеся дела и вернуть случайно удалённую запись вместе с отметкой.',
    learned:'Сериализация в JSON и восстановление данных из localStorage.', change:'Фильтр по состоянию, шкала из листьев и отмена последнего удаления.'
  },
  {
    title:'Смена', tech:['JavaScript','Google Sheets','Apps Script','API'], image:'img/04.png',url:'source/04.zip',
    demo:'https://script.google.com/macros/s/AKfycbyT-LmrbFxzI69pR23c6cAc30yTRFFOYyO43FMLl5wwLnwi9uO-dyeqm520NclAMeaW/exec', repository:'https://github.com/Savchenko-olen/practice4',
    text:'Список дел синхронизируется через Google Sheets. Бот показывает остаток по команде /left, а сайт считает дневной опыт. На снимке локальный интерфейс с тестовыми данными.',
    learned:'Webhook, серверные функции и связь двух листов по ID.', change:'Нумерация сохраняется при сортировке выполненных дел. Каждая отметка даёт 10 XP.',
    run:'Перенесите Code.gs и Index.html в Apps Script при таблице. Запустите setupProject и выполните шаги из ЗАПУСК.md.'
  },
  {
    title:'Лента времени', tech:['Python','Streamlit','API','JSON'], image:'img/05.png',url:'source/05.zip',
    demo:'https://practice5-production-b68d1186.up.railway.app/', repository:'https://github.com/Savchenko-olen/practice5',
    text:'Фильмы собраны в хронологическую программу. Если это возможно, три картины представляют разные десятилетия.',
    learned:'Фильтры REST API, обработка HTTP-ошибок и разбор JSON.', change:'Отбор по десятилетиям, музыкальный жанр и переход на TMDB.',
    run:'Установите зависимости из requirements.txt, укажите свой TMDB_TOKEN в .env и запустите streamlit run app.py.'
  }
];
