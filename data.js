// Аутентичные данные бренда «Клумбалэнд» (Тула) на основе klumbaland.ru

window.KLUMBA_DATA = {
  brand: {
    name: 'Клумбалэнд',
    city: 'Тула',
    phone: '+7 (4872) 57-76-19',
    phoneRaw: '+74872577619',
    email: 'info@klumba71.ru',
    legal: 'ИП Герасимов Никита Андреевич · ИНН 710516363050 · ОГРНИП 310715430000021 · г. Тула, ул. Н. Островского, д. 53',
    socials: {
      vk: 'https://vk.com/klumbaland',
      telegram: 'https://t.me/Klumbaland_bot',
      whatsapp: 'https://wa.clck.bar/79606198454',
      max: 'https://max.ru/id710516363050_bot'
    }
  },

  categories: [
    { id: 'all', label: 'Вся коллекция' },
    { id: 'express', label: 'За 20–59 мин', badge: '24/7' },
    { id: 'roses', label: 'Розы' },
    { id: 'hydrangeas', label: 'Гортензии' },
    { id: '101', label: '101 роза' },
    { id: 'sets', label: 'Комплименты' }
  ],

  products: [
    {
      id: 'magic-spray-roses',
      title: 'Магия кустовых роз',
      subtitle: 'Пионовидные кустовые розы, серебристый эвкалипт, матовая корейская калька',
      category: 'roses',
      tags: ['hit', 'express'],
      badge: 'Хит продаж',
      price: 5090,
      oldPrice: null,
      image: 'assets/images/spray-roses.jpg',
      rating: '4.9',
      reviewsCount: 142,
      branch: 'Красноармейский пр-т, 13',
      deliveryMinutes: 'от 25 мин',
      is247: true,
      stemCount: '25 веток',
      sizes: [
        { label: 'S · 15 веток', multiplier: 0.78 },
        { label: 'M · 25 веток', multiplier: 1 },
        { label: 'L · 39 веток', multiplier: 1.38 }
      ]
    },
    {
      id: 'michelle-duo',
      title: 'Дуо-букет «Моя Мишель»',
      subtitle: 'Небесная голландская гортензия и персиковая эквадорская роза с эвкалиптом',
      category: 'hydrangeas',
      tags: ['hit'],
      badge: 'Выбор флористов',
      price: 8390,
      oldPrice: null,
      image: 'assets/images/peach-velvet.jpg',
      rating: '5.0',
      reviewsCount: 98,
      branch: 'ул. Тургеневская, 7а',
      deliveryMinutes: 'от 35 мин',
      is247: false,
      stemCount: 'Авторский M',
      sizes: [
        { label: 'M · Как на фото', multiplier: 1 },
        { label: 'L · Гранд-сфера', multiplier: 1.32 }
      ]
    },
    {
      id: 'kenya-101-white',
      title: '101 белая роза Кения',
      subtitle: 'Плотный упругий бутон, бережная охапка 40 см под глубокой изумрудной лентой',
      category: '101',
      tags: ['hit', 'express'],
      badge: '−15% предзаказ',
      price: 7590,
      oldPrice: 8900,
      image: 'assets/images/ivory-macro.jpg',
      rating: '5.0',
      reviewsCount: 215,
      branch: 'Красноармейский пр-т, 13',
      deliveryMinutes: 'от 30 мин',
      is247: true,
      stemCount: '101 роза · 40 см',
      sizes: [
        { label: '51 роза', multiplier: 0.58 },
        { label: '101 роза · 40 см', multiplier: 1 },
        { label: '101 роза · 60 см', multiplier: 1.45 }
      ]
    },
    {
      id: 'euphoria-hydrangea',
      title: 'Розы и веточки «Эйфория»',
      subtitle: 'Пышный ягодный микс нежных кустовых роз и цинерарии в шелковой ленте',
      category: 'roses',
      tags: ['hit', 'express'],
      badge: 'Новинка',
      price: 5090,
      oldPrice: null,
      image: 'assets/images/euphoria-berry.jpg',
      rating: '4.9',
      reviewsCount: 84,
      branch: 'Ликерка Лофт · Ленина, 85к1',
      deliveryMinutes: 'от 30 мин',
      is247: false,
      stemCount: 'Размер M',
      sizes: [
        { label: 'S · Камерный', multiplier: 0.82 },
        { label: 'M · Как на фото', multiplier: 1 },
        { label: 'L · Премиум', multiplier: 1.35 }
      ]
    },
    {
      id: 'heavenly-love-duo',
      title: 'Гортензия «Любовь небесная»',
      subtitle: 'Воздушная голубая гортензия с абрикосовыми розами Девид Остин',
      category: 'hydrangeas',
      tags: ['express'],
      badge: 'Фото перед выездом',
      price: 5390,
      oldPrice: null,
      image: 'assets/images/hydrangea-sky.jpg',
      rating: '5.0',
      reviewsCount: 74,
      branch: 'Щёкинское шоссе, 1а',
      deliveryMinutes: 'от 20 мин',
      is247: true,
      stemCount: 'Авторский M',
      sizes: [
        { label: 'M · Как на фото', multiplier: 1 },
        { label: 'L · Премиум', multiplier: 1.34 }
      ]
    },
    {
      id: 'rhythms-of-heart',
      title: 'Букет «Ритмы сердца»',
      subtitle: 'Клубнично-розовые розы пионовидной формы с веточками хамелациума',
      category: 'sets',
      tags: ['express', 'sale'],
      badge: 'Спеццена витрины',
      price: 4890,
      oldPrice: 5890,
      image: 'assets/images/strawberry-buds.jpg',
      rating: '4.9',
      reviewsCount: 63,
      branch: 'ул. Пролетарская, 26а',
      deliveryMinutes: 'от 20 мин',
      is247: false,
      stemCount: 'Готов на витрине',
      sizes: [
        { label: 'Готовый экземпляр', multiplier: 1 },
        { label: '+ 5 гелиевых шаров', multiplier: 1.26 }
      ]
    },
    {
      id: 'french-kiss-ivory',
      title: 'Сет «Французский поцелуй»',
      subtitle: 'Белоснежные садовые розы с эвкалиптом и открыткой-поздравлением в комплекте',
      category: 'sets',
      tags: ['express'],
      badge: 'Витрина 24/7',
      price: 4090,
      oldPrice: null,
      image: 'assets/images/champagne-blush.jpg',
      rating: '4.9',
      reviewsCount: 51,
      branch: 'Красноармейский пр-т, 13',
      deliveryMinutes: 'от 20 мин',
      is247: true,
      stemCount: 'Готов к отправке',
      sizes: [
        { label: 'Стандарт', multiplier: 1 },
        { label: '+ MiPASSION набор', multiplier: 1.15 }
      ]
    }
  ],

  upsells: [
    { id: 'card', title: 'Открытка с вашим текстом', price: 0, note: 'В подарок' },
    { id: 'aquapack', title: 'Аквапак + средство Chrysal', price: 0, note: 'В подарок' },
    { id: 'balloons-1', title: 'Сет гелиевых шаров №1', price: 1290, note: '+1 290 ₽' },
    { id: 'mipassion', title: 'Бомбочка для ванны MiPASSION', price: 590, note: '1+1=3' }
  ],

  branches: [
    {
      id: 'krasnoarm',
      district: 'Центр',
      address: 'Красноармейский проспект, 13',
      hours: 'Круглосуточно 24/7',
      is247: true,
      expressReady: true,
      note: 'Флагманский ночной салон · витрина от 20 мин'
    },
    {
      id: 'shchekino',
      district: 'Привокзальный',
      address: 'Щёкинское шоссе, 1а',
      hours: 'Круглосуточно 24/7',
      is247: true,
      expressReady: true,
      note: 'Круглосуточный супермаркет цветов'
    },
    {
      id: 'likerka',
      district: 'Центр',
      address: 'Проспект Ленина, 85, к. 1',
      hours: '08:00 – 22:00',
      is247: false,
      expressReady: true,
      note: 'ТРК «Ликерка Лофт»'
    },
    {
      id: 'proletar',
      district: 'Пролетарский',
      address: 'ул. Пролетарская, 26а',
      hours: '09:00 – 22:00',
      is247: false,
      expressReady: true,
      note: 'Новый салон · спеццены на готовую витрину'
    },
    {
      id: 'turgenev',
      district: 'Центр',
      address: 'ул. Тургеневская, 7а',
      hours: '08:00 – 22:00',
      is247: false,
      expressReady: true,
      note: 'Авторские букеты и свадебная флористика'
    },
    {
      id: 'oktyabr48',
      district: 'Зареченский',
      address: 'ул. Октябрьская, 48д',
      hours: '08:00 – 22:00',
      is247: false,
      expressReady: false,
      note: 'Удобная парковка и самовывоз'
    },
    {
      id: 'globus-okt',
      district: 'Зареченский',
      address: 'ул. Октябрьская, 215 (Глобус)',
      hours: '09:00 – 22:00',
      is247: false,
      expressReady: false,
      note: 'В галерее гипермаркета «Глобус»'
    },
    {
      id: 'marata',
      district: 'Пролетарский',
      address: 'ул. Марата, 26г',
      hours: '08:00 – 22:00',
      is247: false,
      expressReady: true,
      note: 'Монобукеты и комнатные растения'
    },
    {
      id: 'vilyamsa',
      district: 'Пролетарский',
      address: 'ул. Вильямса, 30б',
      hours: '08:00 – 22:00',
      is247: false,
      expressReady: false,
      note: 'Свежая срезка и подарки'
    },
    {
      id: 'shipunova',
      district: 'Криволучье',
      address: 'ул. Аркадия Шипунова, 1а (Глобус)',
      hours: '09:00 – 22:00',
      is247: false,
      expressReady: false,
      note: 'В галерее «Глобус»'
    },
    {
      id: 'obrucheva',
      district: 'Центр',
      address: 'ул. Академика Обручева, 2',
      hours: '08:00 – 20:00',
      is247: false,
      expressReady: false,
      note: 'Тихий салон у центральных улиц'
    },
    {
      id: 'novomosk',
      district: 'Южный выезд',
      address: 'Новомосковское шоссе, 28/1',
      hours: '09:00 – 21:00',
      is247: false,
      expressReady: false,
      note: 'Удобный заезд за город'
    }
  ],

  deliveryOptions: [
    { id: 'standard-day', title: 'Стандартная по Туле (10:00–20:00)', desc: 'Точный 2-часовой интервал', price: 350, smallOrderPrice: 450 },
    { id: 'express', title: 'Экспресс-курьер (от 20 до 59 мин)', desc: 'Выезд из ближайшего салона к адресу', price: 600, smallOrderPrice: 600 },
    { id: 'night', title: 'Ночная доставка (20:00–10:00)', desc: 'Из круглосуточных точек 24/7', price: 600, smallOrderPrice: 600 },
    { id: 'pickup', title: 'Самовывоз из салона (12 адресов)', desc: 'Соберём к вашему визиту без очереди', price: 0, smallOrderPrice: 0 }
  ],

  reviews: [
    {
      author: 'Алина К.',
      source: 'Яндекс Карты · 5.0',
      branch: 'Ликерка Лофт',
      text: 'Заказывала гортензию из другого города маме в Тулу. Прислали фото и видео букета до выезда курьера, доставили бережно в аквапаке точно ко времени.'
    },
    {
      author: 'Дмитрий В.',
      source: '2ГИС · 5.0',
      branch: 'Красноармейский, 13 (24/7)',
      text: 'Выручили ночью в 01:30 — оформил 101 белую розу с экспресс-доставкой. Бутон плотный, свежий, букет простоял больше недели.'
    },
    {
      author: 'Екатерина М.',
      source: 'Яндекс Карты · 5.0',
      branch: 'Пролетарская, 26а',
      text: 'Очень нравится витрина готовых букетов: видишь реальный экземпляр и забираешь за 20 минут. Подкормка для воды и открытка всегда в комплекте.'
    }
  ]
};
