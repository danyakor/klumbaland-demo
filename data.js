// Оригинальные товары, логотип, цены и филиалы сети «Клумбалэнд» (Тула) с сайта klumbaland.ru

(function () {
  const KLUMBA_FULL = 'https://klumbaland.ru/sites/default/files/products_new/';
  const KLUMBA_THUMB = 'https://klumbaland.ru/sites/default/files/styles/product/public/products_new/';

  function klumbaImg(file) {
    return {
      image: KLUMBA_FULL + file,
      fallbackImage: KLUMBA_THUMB + file
    };
  }

  function makeItem(opts) {
    const imgs = klumbaImg(opts.file);
    const defaultSizes = [
      { label: 'S · Камерный', multiplier: 0.78 },
      { label: 'M · Как на фото', multiplier: 1 },
      { label: 'L · Премиум', multiplier: 1.35 }
    ];
    return {
      id: opts.id,
      title: opts.title,
      subtitle: opts.subtitle,
      category: opts.category,
      tags: opts.tags || [opts.category],
      badge: opts.badge || 'В наличии',
      price: opts.price,
      oldPrice: opts.oldPrice || null,
      image: imgs.image,
      fallbackImage: imgs.fallbackImage,
      isContain: Boolean(opts.isContain),
      rating: opts.rating || '4.9',
      branch: opts.branch || 'Красноармейский пр-т, 13',
      deliveryMinutes: opts.deliveryMinutes || 'от 30 мин',
      is247: Boolean(opts.is247),
      sizes: opts.sizes || defaultSizes
    };
  }

  window.KLUMBA_DATA = {
    brand: {
      name: 'Клумбалэнд',
      city: 'Тула',
      logoUrl: 'https://klumbaland.ru/sites/all/themes/klumba_new/img/layout/logo.png',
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
      { id: 'all', label: 'Все разделы' },
      { id: 'hits', label: 'Хиты продаж' },
      { id: 'express', label: 'За 20–59 мин', badge: '24/7' },
      { id: 'roses', label: 'Розы' },
      { id: '101', label: '101 роза' },
      { id: 'hydrangeas', label: 'Гортензии' },
      { id: 'mono', label: 'Монобукеты' },
      { id: 'winter', label: 'Зимняя коллекция' },
      { id: 'compositions', label: 'Коробки и корзины' },
      { id: 'plants', label: 'Комнатные' },
      { id: 'wedding', label: 'Букет невесты' },
      { id: 'balloons', label: 'Шары и сеты' }
    ],

    products: [
      // Главная — Хиты продаж (6)
      makeItem({
        id: 'love-sky',
        title: 'Дуо-букет с гортензией «Любовь небесная»',
        subtitle: 'Воздушная голубая гортензия и нежная роза в фирменной упаковке',
        category: 'hydrangeas',
        tags: ['hits', 'hydrangeas'],
        badge: 'Хит продаж',
        price: 5390,
        file: 'lev08789.jpg',
        rating: '5.0',
        branch: 'Красноармейский пр-т, 13',
        deliveryMinutes: 'от 25 мин',
        is247: true
      }),
      makeItem({
        id: 'sensuality-hydrangea',
        title: 'Монобукет с гортензией «Чувственность»',
        subtitle: 'Объёмный монобукет из свежей гортензии с атласной лентой',
        category: 'hydrangeas',
        tags: ['hits', 'hydrangeas', 'mono'],
        badge: 'Хит продаж',
        price: 6190,
        file: '2023-03-15_klumba129999.jpg',
        rating: '5.0',
        branch: 'Ликерка Лофт · Ленина, 85к1',
        deliveryMinutes: 'от 30 мин'
      }),
      makeItem({
        id: 'blue-lagoon-m',
        title: 'Букет с гортензией «Голубая лагуна» М',
        subtitle: 'Свежий микс нежной гортензии и ароматных сезонных акцентов',
        category: 'hydrangeas',
        tags: ['hits', 'hydrangeas'],
        badge: 'Хит продаж',
        price: 5690,
        file: 'img_9573_catalog.jpg',
        branch: 'ул. Тургеневская, 7а',
        deliveryMinutes: 'от 35 мин'
      }),
      makeItem({
        id: 'first-love-hydrangea',
        title: 'Букет с гортензией «Первая любовь»',
        subtitle: 'Нежная палитра с крупным соцветием гортензии в матовой плёнке',
        category: 'hydrangeas',
        tags: ['hits', 'hydrangeas'],
        badge: 'Хит продаж',
        price: 5890,
        file: 'photo_5395383594668651389_y.jpg',
        rating: '5.0',
        branch: 'Щёкинское шоссе, 1а',
        deliveryMinutes: 'от 25 мин',
        is247: true
      }),
      makeItem({
        id: 'don-juan-serenade',
        title: 'Букет с гортензией «Серенада Дон Жуана»',
        subtitle: 'Эффектная авторская композиция с выразительной гортензией',
        category: 'hydrangeas',
        tags: ['hits', 'hydrangeas'],
        badge: 'Выбор флористов',
        price: 7090,
        file: 'photo_5395622708382922991_y.jpg',
        rating: '5.0',
        branch: 'Красноармейский пр-т, 13',
        is247: true
      }),
      makeItem({
        id: 'pearl-shore-m',
        title: 'Букет «Жемчужный берег» М',
        subtitle: 'Лёгкий светлый букет в жемчужно-кремовой гамме для особого повода',
        category: 'hits',
        tags: ['hits'],
        badge: 'Хит продаж',
        price: 6090,
        file: 'img_8876_fon_seryy.jpg',
        branch: 'ул. Пролетарская, 26а',
        deliveryMinutes: 'от 30 мин'
      }),

      // Главная — Актуальная коллекция (6)
      makeItem({
        id: 'honey-basket-s',
        title: 'Корзина с хризантемой «Медовая» S',
        subtitle: 'Тёплая солнечная корзина со стойкой хризантемой на флористической губке',
        category: 'compositions',
        tags: ['hits', 'compositions'],
        badge: 'Актуальное',
        price: 5590,
        file: 'img_8994_ispravlennyy_fon.jpg',
        branch: 'ул. Пролетарская, 26а',
        deliveryMinutes: 'от 35 мин',
        sizes: [
          { label: 'S · Как на фото', multiplier: 1 },
          { label: 'M · Пышная корзина', multiplier: 1.28 }
        ]
      }),
      makeItem({
        id: 'my-michelle-m',
        title: 'Букет с гортензией «Моя Мишель» М',
        subtitle: 'Премиальный дуэт небесной гортензии и персиковых роз',
        category: 'hydrangeas',
        tags: ['hits', 'hydrangeas'],
        badge: 'Выбор флористов',
        price: 8390,
        file: 'img_7753_1.jpg',
        rating: '5.0',
        branch: 'ул. Тургеневская, 7а',
        deliveryMinutes: 'от 35 мин'
      }),
      makeItem({
        id: 'violet-garden-basket',
        title: 'Корзина с хризантемой «Фиалковый сад»',
        subtitle: 'Пышная плетёная корзина с нежно-сиреневыми хризантемами',
        category: 'compositions',
        tags: ['hits', 'compositions'],
        badge: 'Актуальное',
        price: 7490,
        file: 'img_7816.jpg',
        rating: '5.0',
        branch: 'Ликерка Лофт · Ленина, 85к1',
        deliveryMinutes: 'от 35 мин'
      }),
      makeItem({
        id: 'strawberry-mochi-m',
        title: 'Букет с хризантемой «Клубничный моти» М',
        subtitle: 'Воздушное облако пастельно-розовой хризантемы в матовой кальке',
        category: 'mono',
        tags: ['hits', 'mono'],
        badge: 'Актуальное',
        price: 4590,
        file: 'img_7147.jpg',
        branch: 'Щёкинское шоссе, 1а',
        deliveryMinutes: 'от 25 мин',
        is247: true
      }),
      makeItem({
        id: 'strawberry-mochi-l',
        title: 'Букет с хризантемой «Клубничный моти» L',
        subtitle: 'Крупный охапочный формат нежной хризантемы сорта Бигуди',
        category: 'mono',
        tags: ['hits', 'mono'],
        badge: 'Большой L',
        price: 7290,
        file: 'img_7281.jpg',
        rating: '5.0',
        branch: 'Красноармейский пр-т, 13',
        deliveryMinutes: 'от 25 мин',
        is247: true
      }),
      makeItem({
        id: 'ninel-bouquet',
        title: 'Букет с гортензией и хризантемой «Нинэль»',
        subtitle: 'Контрастный объёмный букет из пышной гортензии и фактурной хризантемы',
        category: 'hydrangeas',
        tags: ['hits', 'hydrangeas'],
        badge: 'Актуальное',
        price: 7490,
        file: 'img_7531_0.jpg',
        rating: '5.0',
        branch: 'Ликерка Лофт · Ленина, 85к1'
      }),

      // Онлайн витрина — экспресс от 20 мин (6)
      makeItem({
        id: 'fruit-orbit',
        title: 'Букет «Фруктовый Орбит»',
        subtitle: 'Готовый свежий букет с витрины салона — сразу готов к выезду курьера',
        category: 'express',
        tags: ['express'],
        badge: 'Витрина 20 мин',
        price: 2990,
        file: 'img_6643_1.jpg',
        branch: 'Ликерка Лофт · Ленина, 85к1',
        deliveryMinutes: 'от 20 мин',
        sizes: [{ label: 'Готовый экземпляр', multiplier: 1 }]
      }),
      makeItem({
        id: 'new-year-planter',
        title: 'Кашпо «В преддверии Нового года»',
        subtitle: 'Готовая интерьерная композиция на витрине Пролетарского района',
        category: 'express',
        tags: ['express', 'winter'],
        badge: 'Витрина 20 мин',
        price: 4490,
        file: 'img_4844.jpg',
        branch: 'ул. Марата, 26г',
        deliveryMinutes: 'от 20 мин',
        sizes: [{ label: 'Готовый экземпляр', multiplier: 1 }]
      }),
      makeItem({
        id: 'new-year-tale',
        title: 'Композиция «Новогодняя сказка»',
        subtitle: 'Ароматный хвойно-цветочный микс в наличии в центральном салоне',
        category: 'express',
        tags: ['express', 'winter'],
        badge: 'Витрина 20 мин',
        price: 4290,
        file: 'img_2501.jpg',
        branch: 'ул. Тургеневская, 7а',
        deliveryMinutes: 'от 20 мин',
        sizes: [{ label: 'Готовый экземпляр', multiplier: 1 }]
      }),
      makeItem({
        id: 'express-hydrangeas',
        title: 'Букет с гортензиями',
        subtitle: 'Собран флористом сегодня: пышный готовый букет с витрины в центре',
        category: 'express',
        tags: ['express', 'hydrangeas'],
        badge: 'Витрина 20 мин',
        price: 4390,
        file: 'img_3616.jpg',
        branch: 'ул. Тургеневская, 7а',
        deliveryMinutes: 'от 20 мин',
        sizes: [{ label: 'Готовый экземпляр', multiplier: 1 }]
      }),
      makeItem({
        id: 'summer-day-bag',
        title: 'Сумочка с кустовой хризантемой «Летний день»',
        subtitle: 'Удобная цветочная сумочка с губкой — не требует вазы',
        category: 'express',
        tags: ['express', 'compositions'],
        badge: 'Витрина 20 мин',
        price: 2190,
        file: 'img_6478_0.jpg',
        branch: 'Ликерка Лофт · Ленина, 85к1',
        deliveryMinutes: 'от 20 мин',
        sizes: [{ label: 'Готовый экземпляр', multiplier: 1 }]
      }),
      makeItem({
        id: 'sunny-express',
        title: 'Букет «Солнечный»',
        subtitle: 'Яркий готовый букет в круглосуточном флагмане на Красноармейском',
        category: 'express',
        tags: ['express'],
        badge: 'Витрина 24/7',
        price: 5290,
        file: 'img_20261203_105458.jpg',
        branch: 'Красноармейский пр-т, 13',
        deliveryMinutes: 'от 20 мин',
        is247: true,
        sizes: [{ label: 'Готовый экземпляр', multiplier: 1 }]
      }),

      // Розы (6)
      makeItem({
        id: 'ice-cream-strawberry-m',
        title: 'Букет с гортензией «Пломбир с клубникой» M',
        subtitle: 'Нежные розы и ягодно-кремовая гортензия в стильной упаковке',
        category: 'roses',
        tags: ['roses', 'hydrangeas'],
        badge: 'Розы',
        price: 7390,
        file: 'img_8933_fon_seryy_0.jpg',
        rating: '5.0',
        branch: 'Красноармейский пр-т, 13',
        is247: true
      }),
      makeItem({
        id: 'euphoria-s',
        title: 'Букет с гортензией «Эйфория» S',
        subtitle: 'Компактный комплимент из благородных роз и фактурной гортензии',
        category: 'roses',
        tags: ['roses', 'hydrangeas', 'hits'],
        badge: 'Популярное',
        price: 3490,
        file: 'img_9488_catalog.jpg',
        branch: 'Ликерка Лофт · Ленина, 85к1'
      }),
      makeItem({
        id: 'pink-dreams',
        title: 'Букет «Розовые мечты»',
        subtitle: 'Лёгкий нежный букет с кустовыми розами на каждый день',
        category: 'roses',
        tags: ['roses'],
        badge: 'Комплимент',
        price: 2490,
        file: 'img_6848.jpeg',
        branch: 'ул. Октябрьская, 48д'
      }),
      makeItem({
        id: 'named-basket-179',
        title: 'Корзина с розами Именная (179 роз)',
        subtitle: 'Грандиозная VIP-корзина из 179 отборных роз для главного события',
        category: 'roses',
        tags: ['roses', 'compositions'],
        badge: 'Премиум 179 роз',
        price: 15990,
        file: 'img_7418_1.jpg',
        rating: '5.0',
        branch: 'Красноармейский пр-т, 13',
        is247: true,
        sizes: [{ label: '179 роз в корзине', multiplier: 1 }]
      }),
      makeItem({
        id: 'pearl-9-roses',
        title: 'Монобукет из 9 белых роз с эвкалиптом «Жемчужина»',
        subtitle: 'Лаконичная классика из белоснежных роз и ароматного эвкалипта',
        category: 'roses',
        tags: ['roses', 'mono'],
        badge: '24/7 в наличии',
        price: 3490,
        file: 'img_9410_1.jpg',
        branch: 'Щёкинское шоссе, 1а',
        is247: true
      }),
      makeItem({
        id: 'strawberry-mousse-m',
        title: 'Букет с гортензией «Клубничный мусс» M',
        subtitle: 'Сочетание нежных роз и розовой гортензии в пышном объёме',
        category: 'roses',
        tags: ['roses', 'hydrangeas'],
        badge: 'Розы',
        price: 5790,
        file: 'img_7264.jpg',
        branch: 'ул. Тургеневская, 7а'
      }),

      // 101 роза (5)
      makeItem({
        id: 'confi-101',
        title: 'Монобукет 101 роза «Конфи»',
        subtitle: 'Стильная охапка из 101 нежной розы по специальной цене сети',
        category: '101',
        tags: ['101', 'hits'],
        badge: '101 роза · Хит',
        price: 7590,
        file: 'img_4951_0.jpg',
        rating: '5.0',
        branch: 'Красноармейский пр-т, 13',
        is247: true,
        sizes: [
          { label: '51 роза', multiplier: 0.58 },
          { label: '101 роза', multiplier: 1 }
        ]
      }),
      makeItem({
        id: 'explosive-passion-101',
        title: '101 роза «Взрывная страсть»',
        subtitle: 'Высокие алые эквадорские розы с плотным бархатным бутоном',
        category: '101',
        tags: ['101'],
        badge: '101 роза',
        price: 24790,
        file: 'lev07233.jpg',
        rating: '5.0',
        branch: 'Красноармейский пр-т, 13',
        is247: true,
        sizes: [{ label: '101 роза Эквадор', multiplier: 1 }]
      }),
      makeItem({
        id: 'white-butterfly-101',
        title: '101 роза «Белый мотылек»',
        subtitle: 'Белоснежный премиальный букет из 101 крупной эквадорской розы',
        category: '101',
        tags: ['101'],
        badge: '101 роза',
        price: 29790,
        file: 'lev07245.jpg',
        rating: '5.0',
        branch: 'Щёкинское шоссе, 1а',
        is247: true,
        sizes: [{ label: '101 роза Эквадор', multiplier: 1 }]
      }),
      makeItem({
        id: 'magical-beauty-101',
        title: 'Букет из 101 малиновой розы «Магическая красота»',
        subtitle: 'Насыщенный малиновый оттенок и высокий стойкий стебель',
        category: '101',
        tags: ['101'],
        badge: '101 роза',
        price: 28790,
        file: 'lev07807.jpg',
        rating: '5.0',
        branch: 'Красноармейский пр-т, 13',
        is247: true,
        sizes: [{ label: '101 роза Эквадор', multiplier: 1 }]
      }),
      makeItem({
        id: 'heart-kisses-101',
        title: '101 роза «Поцелуи сердца»',
        subtitle: 'Двухцветный или выразительный романтичный букет из 101 розы',
        category: '101',
        tags: ['101'],
        badge: '101 роза',
        price: 28790,
        file: 'lev07214.jpg',
        rating: '5.0',
        branch: 'Щёкинское шоссе, 1а',
        is247: true,
        sizes: [{ label: '101 роза Эквадор', multiplier: 1 }]
      }),

      // Гортензии (3)
      makeItem({
        id: 'pearl-shore-s',
        title: 'Букет «Жемчужный берег» S',
        subtitle: 'Компактная версия нежного букета с воздушной гортензией',
        category: 'hydrangeas',
        tags: ['hydrangeas'],
        badge: 'Гортензии',
        price: 3690,
        file: 'img_9445_catalog.jpg',
        branch: 'Ликерка Лофт · Ленина, 85к1'
      }),
      makeItem({
        id: 'strawberry-mousse-l',
        title: 'Букет с гортензией «Клубничный мусс» L',
        subtitle: 'Большой формат букета с нежно-розовой гортензией и розами',
        category: 'hydrangeas',
        tags: ['hydrangeas'],
        badge: 'Гортензии L',
        price: 5790,
        file: 'img_7264.jpg',
        branch: 'ул. Тургеневская, 7а'
      }),
      makeItem({
        id: 'rowan-on-snow',
        title: 'Букет с гортензией «Рябина на снегу»',
        subtitle: 'Контрастный сезонный букет с белой гортензией и ягодными акцентами',
        category: 'hydrangeas',
        tags: ['hydrangeas', 'winter'],
        badge: 'Сезонный хит',
        price: 6790,
        file: 'img_0094_catalog.jpg',
        rating: '5.0',
        branch: 'Красноармейский пр-т, 13',
        is247: true
      }),

      // Монобукеты / Все букеты (5)
      makeItem({
        id: 'starry-night',
        title: 'Букет «Звездная ночь»',
        subtitle: 'Стильный лаконичный монобукет по доступной цене',
        category: 'mono',
        tags: ['mono'],
        badge: 'Монобукет',
        price: 2590,
        file: 'img_9400.jpg',
        branch: 'ул. Марата, 26г'
      }),
      makeItem({
        id: 'rhythms-of-heart',
        title: 'Монобукет из кустовых роз «Ритмы сердца»',
        subtitle: 'Пышные кустовые розы в единой гармоничной палитре',
        category: 'mono',
        tags: ['mono', 'roses', 'hits'],
        badge: 'Хит продаж',
        price: 5190,
        file: 'img_5162.jpg',
        rating: '5.0',
        branch: 'Красноармейский пр-т, 13',
        is247: true
      }),
      makeItem({
        id: 'mary-jane-french',
        title: 'Букет из французских роз «Мэри Джейн»',
        subtitle: 'Вывернутые пионовидные лепестки французской розы в стильной кальке',
        category: 'mono',
        tags: ['mono', 'roses'],
        badge: 'Французская роза',
        price: 2990,
        file: 'img_1956_1.jpg',
        branch: 'Ликерка Лофт · Ленина, 85к1'
      }),
      makeItem({
        id: 'zephyr-hydrangea',
        title: 'Монобукет с гортензией «Зефир»',
        subtitle: 'Лёгкий воздушный букет с пастельной гортензией',
        category: 'mono',
        tags: ['mono', 'hydrangeas'],
        badge: 'Монобукет',
        price: 3490,
        file: 'img_1977.jpg',
        branch: 'ул. Тургеневская, 7а'
      }),
      makeItem({
        id: 'pink-dreams-m',
        title: 'Букет с кустовыми розами «Розовые мечты» M',
        subtitle: 'Средний размер пышного букета из нежных кустовых роз',
        category: 'mono',
        tags: ['mono', 'roses'],
        badge: 'Кустовая роза',
        price: 4690,
        file: 'img_6859_1_0.jpeg',
        branch: 'ул. Пролетарская, 26а'
      }),

      // Зимняя/сезонная коллекция (6)
      makeItem({
        id: 'winter-symphony',
        title: 'Композиция «Зимняя симфония»',
        subtitle: 'Стойкий нобилис, свежие цветы и зимний декор в кашпо',
        category: 'winter',
        tags: ['winter', 'compositions'],
        badge: 'Зима',
        price: 3990,
        file: 'img_9973_catalog_v2.jpg',
        branch: 'Ликерка Лофт · Ленина, 85к1'
      }),
      makeItem({
        id: 'velvet-jar',
        title: 'Банка «Бархат»',
        subtitle: 'Дизайнерская стеклянная композиция в тёплых бархатных тонах',
        category: 'winter',
        tags: ['winter', 'compositions'],
        badge: 'Зима',
        price: 5090,
        file: 'img_0015_catalog.jpg',
        branch: 'ул. Тургеневская, 7а'
      }),
      makeItem({
        id: 'christmas-eggnog',
        title: 'Композиция «Рождественский эгг-ног»',
        subtitle: 'Уютная праздничная композиция со свежей хвоей и кремовыми цветами',
        category: 'winter',
        tags: ['winter', 'compositions'],
        badge: 'Зима',
        price: 5190,
        file: 'img_9890_catalog.jpg',
        branch: 'Красноармейский пр-т, 13',
        is247: true
      }),
      makeItem({
        id: 'sugar-cranberry',
        title: 'Банка «Клюква в сахаре»',
        subtitle: 'Эффектная зимняя композиция с алыми и заснеженными акцентами',
        category: 'winter',
        tags: ['winter', 'compositions'],
        badge: 'Зима',
        price: 5190,
        file: 'img_0042_catalog.jpg',
        branch: 'Щёкинское шоссе, 1а',
        is247: true
      }),
      makeItem({
        id: 'red-velvet-winter',
        title: 'Композиция «Красный бархат»',
        subtitle: 'Насыщенная алая палитра с ароматной живой хвоей нобилиса',
        category: 'winter',
        tags: ['winter', 'compositions'],
        badge: 'Зима',
        price: 5690,
        file: 'img_9871_catalog.jpg',
        branch: 'ул. Пролетарская, 26а'
      }),
      makeItem({
        id: 'winter-fairy-jar',
        title: 'Банка «Зимняя сказка»',
        subtitle: 'Стеклянное кашпо-композиция, создающее праздничную атмосферу',
        category: 'winter',
        tags: ['winter', 'compositions'],
        badge: 'Зима',
        price: 5790,
        file: 'img_0069_catalog.jpg',
        branch: 'Ликерка Лофт · Ленина, 85к1'
      }),

      // Композиции — коробки и корзины (3)
      makeItem({
        id: 'christmas-wreath',
        title: 'Венок «Рождественский»',
        subtitle: 'Интерьерный венок из натурального неосыпающегося нобилиса',
        category: 'compositions',
        tags: ['compositions', 'winter'],
        badge: 'Композиция',
        price: 5990,
        file: 'img_0378_catalog.jpg',
        branch: 'ул. Тургеневская, 7а'
      }),
      makeItem({
        id: 'emerald-comp',
        title: 'Композиция «Изумруд»',
        subtitle: 'Глубокая изумрудная палитра в стильной коробке-основе',
        category: 'compositions',
        tags: ['compositions', 'winter'],
        badge: 'Композиция',
        price: 5990,
        file: 'img_9917_catalog.jpg',
        branch: 'Красноармейский пр-т, 13',
        is247: true
      }),
      makeItem({
        id: 'big-red-box-ny',
        title: 'Композиция в большой красной коробке «Новогодняя»',
        subtitle: 'Праздничная шляпная коробка внушительного размера с декором',
        category: 'compositions',
        tags: ['compositions', 'winter'],
        badge: 'Шляпная коробка',
        price: 6190,
        file: 'novogodnyaya_6190_catalog_v2_1.jpg',
        branch: 'Ликерка Лофт · Ленина, 85к1'
      }),

      // Комнатные растения (6, прозрачные PNG)
      makeItem({
        id: 'guzmania-50',
        title: 'Гузмания 50×14 микс',
        subtitle: 'Яркое экзотическое комнатное растение с длительным цветением',
        category: 'plants',
        tags: ['plants'],
        badge: 'Комнатное',
        price: 3150,
        file: '95ca6c8f-8035-4e56-92a6-c340bf44edd6.png',
        isContain: true,
        branch: 'ул. Вильямса, 30б',
        sizes: [{ label: 'Горшок d14 · 50 см', multiplier: 1 }]
      }),
      makeItem({
        id: 'azalea-25',
        title: 'Азалия 25×12 микс нежно-розовая',
        subtitle: 'Цветущий пышный кустик азалии в подарочном оформлении',
        category: 'plants',
        tags: ['plants'],
        badge: 'Комнатное',
        price: 2150,
        file: '201f26aa-3038-451d-a220-aae91170d141.png',
        isContain: true,
        branch: 'ул. Октябрьская, 215 (Глобус)',
        sizes: [{ label: 'Горшок d12 · 25 см', multiplier: 1 }]
      }),
      makeItem({
        id: 'spathiphyllum-50',
        title: 'Спатифиллиум 50×13 микс',
        subtitle: 'Неприхотливое «Женское счастье» с белоснежными парусами-цветами',
        category: 'plants',
        tags: ['plants'],
        badge: 'Комнатное',
        price: 1350,
        file: '9003b9e5-afa9-43d9-be6e-12072324c14e.png',
        isContain: true,
        branch: 'ул. Марата, 26г',
        sizes: [{ label: 'Горшок d13 · 50 см', multiplier: 1 }]
      }),
      makeItem({
        id: 'phalaenopsis-white-55',
        title: 'Фаленопсис 55×12 белая, 1 ветка',
        subtitle: 'Классическая белоснежная орхидея Фаленопсис с крупными цветками',
        category: 'plants',
        tags: ['plants'],
        badge: 'Орхидея',
        price: 1890,
        file: '67fa4034-410e-4e2d-9131-842c08d8ecd8.png',
        isContain: true,
        branch: 'Красноармейский пр-т, 13',
        is247: true,
        sizes: [{ label: '1 ветка · 55 см', multiplier: 1 }]
      }),
      makeItem({
        id: 'phalaenopsis-60-2',
        title: 'Фаленопсис 60×12, 2 ветки',
        subtitle: 'Эффектная орхидея на два цветоноса в идеальном состоянии',
        category: 'plants',
        tags: ['plants'],
        badge: 'Орхидея · 2 ветки',
        price: 2190,
        file: 'ac94232e-a4f4-4d42-809d-8860c95b5f14.png',
        isContain: true,
        branch: 'ул. Аркадия Шипунова, 1а (Глобус)',
        sizes: [{ label: '2 ветки · 60 см', multiplier: 1 }]
      }),
      makeItem({
        id: 'phalaenopsis-65-1',
        title: 'Фаленопсис 65×12, 1 ветка',
        subtitle: 'Высокая элегантная орхидея с крупным каскадом бутонов',
        category: 'plants',
        tags: ['plants'],
        badge: 'Орхидея',
        price: 2190,
        file: 'c33495ed-dc56-4fc9-8f52-4bce50041c7a.png',
        isContain: true,
        branch: 'Ликерка Лофт · Ленина, 85к1',
        sizes: [{ label: '1 ветка · 65 см', multiplier: 1 }]
      }),

      // Букет невесты (6)
      makeItem({
        id: 'wedding-heavenly',
        title: 'Свадебный букет «Небесное благословение»',
        subtitle: 'Нежный свадебный букет с бутоньеркой по предзаказу',
        category: 'wedding',
        tags: ['wedding'],
        badge: 'Свадебный',
        price: 6190,
        file: '49451b1a21c900eb4cdc294c610938a0.jpg',
        rating: '5.0',
        branch: 'ул. Тургеневская, 7а'
      }),
      makeItem({
        id: 'wedding-amore',
        title: 'Свадебный букет «Amore»',
        subtitle: 'Лёгкий романтичный букет невесты для камерной церемонии',
        category: 'wedding',
        tags: ['wedding'],
        badge: 'Свадебный',
        price: 2590,
        file: '37de883846ecf1f336d013f426fbe3f1.jpg',
        branch: 'ул. Тургеневская, 7а'
      }),
      makeItem({
        id: 'wedding-boho',
        title: 'Свадебный букет «Бохо»',
        subtitle: 'Фактурная свадебная композиция в свободном стиле бохо',
        category: 'wedding',
        tags: ['wedding'],
        badge: 'Свадебный',
        price: 3690,
        file: 'ccb5a18506c9ae2af5bde14b1f8b9fbe.jpg',
        branch: 'Ликерка Лофт · Ленина, 85к1'
      }),
      makeItem({
        id: 'wedding-veil',
        title: 'Свадебный букет из гербер «Вуаль»',
        subtitle: 'Воздушный белоснежный букет невесты на атласной ленте',
        category: 'wedding',
        tags: ['wedding'],
        badge: 'Свадебный',
        price: 3990,
        file: '8c00aebc0e593140b7be520c6e138414.jpg',
        branch: 'ул. Тургеневская, 7а'
      }),
      makeItem({
        id: 'wedding-violet',
        title: 'Свадебный букет «Вайлет»',
        subtitle: 'Изысканный букет с фиалково-пудровыми акцентами',
        category: 'wedding',
        tags: ['wedding'],
        badge: 'Свадебный',
        price: 4190,
        file: 'bb5a82d89fad58e1b28218dd106fd6c6.jpg',
        branch: 'ул. Тургеневская, 7а'
      }),
      makeItem({
        id: 'wedding-elleya',
        title: 'Свадебный букет с эустомой «Эллея»',
        subtitle: 'Невесомая эустома и розы для утончённого свадебного образа',
        category: 'wedding',
        tags: ['wedding'],
        badge: 'Свадебный',
        price: 4390,
        file: '9cb8b7951656c24b013a9e822f0e1999_0.jpg',
        branch: 'Ликерка Лофт · Ленина, 85к1'
      }),

      // Воздушные шары (6)
      makeItem({
        id: 'gift-set-4',
        title: 'Подарочный сет с шарами и розами №4',
        subtitle: 'Готовый эффектный дуэт: букет роз и связка гелиевых шаров',
        category: 'balloons',
        tags: ['balloons', 'roses', 'express'],
        badge: 'Сет с шарами',
        price: 5890,
        file: 'img_1049.jpg',
        rating: '5.0',
        branch: 'Красноармейский пр-т, 13',
        is247: true
      }),
      makeItem({
        id: 'bubble-1',
        title: 'Шар BUBBLE №1',
        subtitle: 'Прозрачный шар-сфера с перьями или конфетти и индивидуальной надписью',
        category: 'balloons',
        tags: ['balloons'],
        badge: 'Шары',
        price: 1190,
        file: 'img_6705.jpg',
        branch: 'Щёкинское шоссе, 1а',
        is247: true,
        sizes: [{ label: 'Шар Bubble 45 см', multiplier: 1 }]
      }),
      makeItem({
        id: 'hearts-set-15m',
        title: 'Сет шаров-сердец 15 шт М',
        subtitle: 'Пышный фонтан из 15 фольгированных сердец с обработкой Hi-Float',
        category: 'balloons',
        tags: ['balloons'],
        badge: '15 шаров',
        price: 7690,
        file: '15_sht_m.jpg',
        branch: 'ул. Пролетарская, 26а',
        sizes: [{ label: '15 фольгированных сердец', multiplier: 1 }]
      }),
      makeItem({
        id: 'hearts-set-20l',
        title: 'Сет шаров-сердец 20 шт L',
        subtitle: 'Большое облако из 20 гелиевых сердец для яркого сюрприза',
        category: 'balloons',
        tags: ['balloons'],
        badge: '20 шаров',
        price: 9990,
        file: '20_sht_l.jpg',
        branch: 'Красноармейский пр-т, 13',
        is247: true,
        sizes: [{ label: '20 фольгированных сердец', multiplier: 1 }]
      }),
      makeItem({
        id: 'hearts-set-9s',
        title: 'Сет шаров-сердец 9 шт S',
        subtitle: 'Компактный стильный фонтан из 9 фольгированных сердец',
        category: 'balloons',
        tags: ['balloons'],
        badge: '9 шаров',
        price: 4690,
        file: '9_sht_s.png',
        isContain: true,
        branch: 'Ликерка Лофт · Ленина, 85к1',
        sizes: [{ label: '9 фольгированных сердец', multiplier: 1 }]
      }),
      makeItem({
        id: 'balloons-set-14',
        title: 'Сет шаров №14',
        subtitle: 'Гармоничный подарочный набор гелиевых шаров с грузиком',
        category: 'balloons',
        tags: ['balloons'],
        badge: 'Шары',
        price: 3990,
        file: '2350_rub.jpg',
        branch: 'ул. Марата, 26г',
        sizes: [{ label: 'Готовый сет', multiplier: 1 }]
      })
    ],

    upsells: [
      { id: 'card', title: 'Открытка с вашим текстом', price: 0, note: 'В подарок' },
      { id: 'aquapack', title: 'Аквапак + средство Chrysal', price: 0, note: 'В подарок' },
      { id: 'balloons-1', title: 'Шар BUBBLE №1 к букету', price: 1190, note: '+1 190 ₽' },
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
        text: 'Выручили ночью в 01:30 — оформил 101 розу с экспресс-доставкой. Бутон плотный, свежий, букет простоял больше недели.'
      },
      {
        author: 'Екатерина М.',
        source: 'Яндекс Карты · 5.0',
        branch: 'Пролетарская, 26а',
        text: 'Очень нравится витрина готовых букетов: видишь реальный экземпляр и забираешь за 20 минут. Подкормка для воды и открытка всегда в комплекте.'
      }
    ]
  };
})();
