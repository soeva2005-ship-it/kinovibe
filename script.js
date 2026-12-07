const categories = [
  {
    id: "love", title: "Любить", tone: "wine",
    subtitle: "Когда хочется бабочек в животе",
    films: [
      {
        title: "Дневник памяти",
        poster: "https://filmartgallery.com/cdn/shop/files/The-Notebook-Vintage-Movie-Poster-Original_3345558d_600x.jpg?v=1771980053",
        description: "Любовь двух противоположностей, которые не должны быть вместе, но притягиваются благодаря счастливым случайностям. Здесь и подростковая романтика, и отношения взрослых людей со своими проблемами: возлюбленные ломают все преграды на пути воссоединения."
      },
      {
        title: "Как отделаться от парня за 10 дней",
        poster: "https://www.movieposters.com/cdn/shop/files/how-to-lose-a-guy-in-10-days_c6d7f4d9.jpg?v=1762505344&width=1680",
        description: "Классика ромкома! Парадокс: она хочет доказать, что сможет оттолкнуть, а он — что притянуть. История о любви на основе спора с шикарным вайбом нулевых."
      },
      {
        title: "Этим летом я стала красивой",
        poster: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak%3D/v3/t/assets/p22096756_b_v13_aa.jpg",
        description: "Сериал про первую влюбленность, взросление и сопутствующие проблемы. Эстетика лета, когда ты была подростком, впервые испытывающим многие радости и горести жизни. Стекло не так страшно, когда знаешь, что раны заживут, верно?"
      },
      {
        title: "Ноттинг Хилл",
        poster: "https://artofthemovies.co.uk/cdn/shop/products/Notting_HillDSOS-136570_ec0814b3-96ef-4205-8604-b1f1aaeb6c13.jpg?v=1673032703",
        description: "Невероятно уютная история книготорговца и звезды (красотка Джулия Робертс — отдельный пинок к просмотру). Благополучная, взрослая, тёплая любовь с тонким британским юмором при просмотре прямо обволакивает изнутри и не даёт бабочкам в животе погибнуть."
      }
    ]
  },
  {
    id: "glass", title: "Поесть стекла", tone: "sage",
    subtitle: "Когда хочется немного разбить сердце",
    films: [
      {
        title: "Виноваты звезды",
        poster: "https://cdn.arageek.com/magazine/MV5BNTVkMTFiZWItOTFkOC00YTc3LWFhYzQtZTg3NzAxZjJlNTAyXkEyXkFqcGdeQXVyODE5NzE3OTE%40._V1_.jpg",
        description: "Классическая болезненная мелодрама о любви через боль и неизбежное. Ты с самого начала знаешь, что конец будет трагичным, но каждый раз сочувствуешь героям и надеешься на лучшее. Описать нельзя, смотреть."
      },
      {
        title: "Сообщения для Изабель",
        poster: "https://images.justwatch.com/poster/345669071/s718/mensagens-para-isabelle.jpg",
        description: "Снова больница и смерть, но уже как начало новой жизни. Героиня отправляет трогательные и невыносимо грустные голосовые на телефон своей покойной сестры, не зная, что он уже перешел другому человеку... Стекло + необъяснимый Tumblr-вайб + нежность."
      },
      {
        title: "Прошлые жизни",
        poster: "https://dx35vtwkllhj9.cloudfront.net/a24films/past-lives/images/regions/us/onesheet.jpg",
        description: "Вы верите в судьбу? Главные герои не могут ей противостоять, как бы ни пытались, и надеются быть вместе хотя бы в следующей жизни. Они успешны и по-своему счастливы, но их сердца навсегда останутся разбитыми первой любовью."
      },
      {
        title: "Время жить",
        poster: "https://image.tmdb.org/t/p/original/sxBv9JifiPkeeex52Mdbw46KwRH.jpg",
        description: "Романтическая драма, хотя я бы даже назвала трагедией. Ты словно просматриваешь семейный альбом, а не кино: отрывки-воспоминания героев воспроизводятся так, будто ты проживаешь жизнь вместе с ними. Самое болезненное здесь — наблюдать, как герои строят совершенно обычное семейное счастье, зная, что оно не будет длиться вечно."
      }
    ]
  },
  {
    id: "girly", title: "Девчачиться", tone: "sand",
    subtitle: "Когда хочется красивой картинки и девичьего настроения",
    films: [
      {
        title: "Бестолковые",
        poster: "https://cdn.posteritati.com/posters/000/000/065/568/clueless-md-web.jpg",
        description: "Комедия о дочери ультрабогатого адвоката, которая просто живет свою лучшую подростковую жизнь: спорит с учителями, помогает «лохушке» из добрых побуждений, занимается почти благородным сводничеством. Ну очень теплая картинка! Классные образы в стиле 90-ых, пышные укладки, запоминающиеся шутки и цитаты героев."
      },
      {
        title: "Отпуск по обмену",
        poster: "https://filmartgallery.com/cdn/shop/files/The-Holiday-Vintage-Movie-Poster-Original_0b86fa06_5000x.jpg?v=1771978329",
        description: "Две девушки, два разбитых сердца и обмен домами, который неожиданно становится началом совершенно новой жизни. Английская глубинка, уютный американский дом, рождественские огоньки, красивые мужчины и неожиданная романтика. Идеальное кино для вечера, когда хочется завернуться в плед, выпить какаву и поверить, что всё обязательно сложится!"
      },
      {
        title: "Шопоголик",
        poster: "https://image.tmdb.org/t/p/original/qV8iFpYJFLTwwzoYspx1lAOWoZz.jpg",
        description: "Если шопинг для тебя не просто хобби, а полноценный образ жизни, то это кино обязательно к просмотру! Главная героиня умеет находить оправдание каждой покупке, даже когда банковский счёт уже давно против неё. Красивые наряды, Нью-Йорк, романтика, витрины и немного финансовой безответственности. Отдельное удовольствие — наблюдать за гардеробом Ребекки: ну как тут устоять?"
      },
      {
        title: "Мамма MIA!",
        poster: "https://movingstory-prod.imgix.net/mx/posters/mamma-mia-51e3c0b9.jpg",
        description: "Греческий остров, лазурное море, белоснежные домики, лёгкие платья и песни ABBA — кажется, идеальнее уже не придумать! Девушка готовится к свадьбе и решает разыскать своего настоящего отца, пригласив на торжество сразу троих возможных кандидатов. Много солнца, танцев, женской дружбы и любви, которая не зависит от возраста. После просмотра хочется купить билет на море и начать новую жизнь где-нибудь на берегу средиземного моря"
      }
    ]
  },
  { id: "think", title: "Подумать и подушнить", tone: "ink", subtitle: "Когда хочется поразмышлять", films: [] },
  { id: "motivation", title: "Замотивироваться", tone: "sage", subtitle: "Когда нужен новый импульс", films: [] },
  { id: "fun", title: "Развесилиться", tone: "sand", subtitle: "Когда хочется просто посмеяться", films: [] },
  { id: "thrill", title: "Пощекотать нервы", tone: "wine", subtitle: "Когда хочется мурашек", films: [] },
  { id: "admire", title: "Любоваться", tone: "ink", subtitle: "Когда хочется красоты", films: [] }
];

const tileTones = ["wine", "sage", "sand", "ink", "sand", "wine", "ink", "sage"];
const grid = document.getElementById("categoryGrid");
const moodSections = document.getElementById("moodSections");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}

grid.innerHTML = categories.map((category, index) => `
  <a class="category-tile tile-${tileTones[index]}" href="#mood-${category.id}">
    <strong>${escapeHTML(category.title)}</strong>
  </a>
`).join("");

moodSections.innerHTML = categories.map((category, index) => {
  const filmCards = category.films.length
    ? `<div class="films-grid">${category.films.map(film => `
        <article class="film-card">
          <div class="poster-frame">
            <img src="${escapeHTML(film.poster)}" alt="Постер: ${escapeHTML(film.title)}" loading="lazy" referrerpolicy="no-referrer">
          </div>
          <div class="film-copy">
            <span class="film-meta">КИНО ПО НАСТРОЕНИЮ</span>
            <h3>${escapeHTML(film.title)}</h3>
            <p>${escapeHTML(film.description)}</p>
          </div>
        </article>`).join("")}</div>`
    : `<div class="empty-state"><strong>Скоро здесь будет кино</strong><p>Подборка для этого настроения ещё собирается.</p></div>`;

  const next = index < categories.length - 1
    ? `<a class="mood-next" href="#mood-${categories[index + 1].id}"><span>СЛЕДУЮЩЕЕ НАСТРОЕНИЕ</span><span>↓</span></a>`
    : `<a class="mood-next" href="#end"><span>К ФИНАЛУ</span><span>↓</span></a>`;

  return `
    <section class="mood mood-${category.tone}" id="mood-${category.id}">
      <div class="section-kicker"><span>КИНО ПО НАСТРОЕНИЮ</span><span>КИНОГИД · КИНОВАЙБ</span></div>
      <div class="mood-heading">
        <div>
          <p class="eyebrow">ТВОЁ НАСТРОЕНИЕ</p>
          <h2 class="mood-title">${escapeHTML(category.title)}</h2>
        </div>
      </div>
      <p class="mood-subtitle">${escapeHTML(category.subtitle)}</p>
      ${filmCards}
      ${next}
    </section>`;
}).join("");
