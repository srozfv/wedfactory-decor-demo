const catalog = [
  {
    "id": 1,
    "category": "Президиум",
    "name": "Президиум с цветами и свечами",
    "description": "Нежное оформление с пышными цветочными композициями и свечами",
    "price": 4000,
    "image": "https://static.tildacdn.one/tild3635-6362-4638-a461-393737303233/noroot.png"
  },
  {
    "id": 5,
    "category": "Гостевые столы",
    "name": "Светлая сервировка гостевого стола",
    "description": "Светлое оформление с нежными цветочными композициями и свечами",
    "price": 2500,
    "image": "https://static.tildacdn.one/tild3134-6138-4933-b138-333466646565/file_000000008ba0723.png"
  },
  {
    "id": 27,
    "category": "Арки и конструкции",
    "name": "Круглая арка",
    "description": "Белая конструкция, 240 см",
    "price": 2000,
    "image": "https://static.tildacdn.one/tild6232-3135-4161-b037-316462393639/file_00000000ba3c71f.png"
  },
  {
    "id": 14,
    "category": "Мебель и текстиль",
    "name": "Прозрачный стул Ghost",
    "description": "Прозрачный поликарбонат",
    "price": null,
    "image": "https://static.tildacdn.one/tild3035-6236-4231-a331-373436633563/file_00000000290071f.png"
  },
  {
    "id": 2,
    "category": "Президиум",
    "name": "Президиум с асимметричной композицией",
    "description": "Элегантное оформление с асимметричной цветочной композицией",
    "price": 4000,
    "image": "https://static.tildacdn.one/tild3765-3639-4338-a462-356435343137/file_0000000073b4722.png"
  },
  {
    "id": 4,
    "category": "Гостевые столы",
    "name": "Стол в зелёной гамме",
    "description": "Зелёное оформление с цветочными композициями и свечами",
    "price": 2500,
    "image": "https://static.tildacdn.one/tild6336-3437-4230-b261-376139303136/file_000000003678723.png"
  },
  {
    "id": 16,
    "category": "Мебель и текстиль",
    "name": "Молочная подушка для стула",
    "description": "Молочный велюр",
    "price": 50,
    "image": "https://static.tildacdn.one/tild3432-3232-4436-a361-623037366362/file_000000002fb8720.png"
  },
  {
    "id": 32,
    "category": "Арки и конструкции",
    "name": "Ширма 340 × 220 см",
    "description": "Белая ширма для фотозоны",
    "price": 3000,
    "image": "https://static.tildacdn.one/tild6365-3339-4433-b838-346233656335/file_00000000e65471f.png"
  },
  {
    "id": 8,
    "category": "Гостевые столы",
    "name": "Минималистичная сервировка",
    "description": "Композиция из зелени со свечами в минималистичном стиле",
    "price": 2500,
    "image": "https://static.tildacdn.one/tild3564-6539-4962-b366-343765656363/file_00000000f1e8723.png"
  },
  {
    "id": 3,
    "category": "Президиум",
    "name": "Президиум с асимметричной композицией — второй вариант",
    "description": "Элегантное оформление с асимметричной цветочной композицией",
    "price": 4000,
    "image": "https://static.tildacdn.one/tild6566-3062-4233-a462-316333323961/file_00000000bb0c722.png"
  },
  {
    "id": 6,
    "category": "Гостевые столы",
    "name": "Стол с ярким текстилем",
    "description": "Контрастное оформление с ярким текстилем, цветами и свечами",
    "price": 2500,
    "image": "https://static.tildacdn.one/tild3330-6438-4334-b837-343838623631/file_000000004ac8722.png"
  },
  {
    "id": 7,
    "category": "Гостевые столы",
    "name": "Стол с зелёной дорожкой",
    "description": "Оформление с зелёным раннером, свечами и цветочными акцентами",
    "price": 2500,
    "image": "https://static.tildacdn.one/tild3137-3763-4065-a662-616133323061/file_000000006700723.png"
  },
  {
    "id": 9,
    "category": "Гостевые столы",
    "name": "Стол с изумрудными салфетками",
    "description": "Элегантное оформление с изумрудными салфетками, свечами и цветочными композициями",
    "price": 2500,
    "image": "https://static.tildacdn.one/tild3961-3362-4235-a139-376166316534/file_000000005160723.png"
  },
  {
    "id": 10,
    "category": "Мебель и текстиль",
    "name": "Скатерть для прямоугольного стола",
    "description": "Белая банкетная ткань",
    "price": 700,
    "image": "https://static.tildacdn.one/tild3531-3134-4064-b032-656338376531/file_000000001dac720.png"
  },
  {
    "id": 11,
    "category": "Мебель и текстиль",
    "name": "Белая скатерть для круглого стола",
    "description": "Белая банкетная ткань",
    "price": 700,
    "image": "https://static.tildacdn.one/tild6538-3631-4066-b439-623566313865/file_00000000643c722.png"
  },
  {
    "id": 12,
    "category": "Мебель и текстиль",
    "name": "Серая скатерть для круглого стола",
    "description": "Серая банкетная ткань",
    "price": 700,
    "image": "https://static.tildacdn.one/tild6334-3466-4234-b265-376533343762/file_000000009a74724.png"
  },
  {
    "id": 13,
    "category": "Мебель и текстиль",
    "name": "Бежевая велюровая скатерть",
    "description": "Бежевый велюр",
    "price": 1500,
    "image": "https://static.tildacdn.one/tild6366-3537-4439-b032-313165303066/file_00000000d1d871f.png"
  },
  {
    "id": 15,
    "category": "Мебель и текстиль",
    "name": "Белый стул Кьявари",
    "description": "Белое дерево",
    "price": null,
    "image": "https://static.tildacdn.one/tild6638-3465-4630-b336-366461323639/file_0000000056b0720.png"
  },
  {
    "id": 17,
    "category": "Мебель и текстиль",
    "name": "Оливковая дорожка для стола",
    "description": "Жатый шифон",
    "price": 300,
    "image": "https://static.tildacdn.one/tild3061-3337-4738-b537-383361373630/file_0000000090e471f.png"
  },
  {
    "id": 18,
    "category": "Мебель и текстиль",
    "name": "Розовая дорожка для стола",
    "description": "Жатый шифон",
    "price": 300,
    "image": "https://static.tildacdn.one/tild6536-3161-4662-b437-353565313163/file_000000001ec4722.png"
  },
  {
    "id": 19,
    "category": "Мебель и текстиль",
    "name": "Оливковая салфетка",
    "description": "Жатый муслин",
    "price": 100,
    "image": "https://static.tildacdn.one/tild3362-3365-4135-a165-646534343635/file_00000000809c71f.png"
  },
  {
    "id": 20,
    "category": "Мебель и текстиль",
    "name": "Молочная салфетка",
    "description": "Жатый муслин",
    "price": 100,
    "image": "https://static.tildacdn.one/tild3436-3938-4131-b533-383238366566/file_000000008714720.png"
  },
  {
    "id": 21,
    "category": "Мебель и текстиль",
    "name": "Банкетные салфетки",
    "description": "Полиэстер, цвета в ассортименте",
    "price": 60,
    "image": "https://static.tildacdn.one/tild3862-6132-4737-a130-616632356230/file_0000000025d4722.png"
  },
  {
    "id": 22,
    "category": "Мебель и текстиль",
    "name": "Подсвечник со свечами",
    "description": "Серебристый металл",
    "price": 1500,
    "image": "https://static.tildacdn.one/tild3437-3532-4336-b230-626137646166/file_00000000d5dc722.png"
  },
  {
    "id": 23,
    "category": "Мебель и текстиль",
    "name": "Светодиодные свечи",
    "description": "Имитация пламени",
    "price": 500,
    "image": "https://static.tildacdn.one/tild6466-3332-4633-a136-336663646134/file_00000000ff6c720.png"
  },
  {
    "id": 24,
    "category": "Мебель и текстиль",
    "name": "Набор из шести ваз",
    "description": "Прозрачное стекло",
    "price": 900,
    "image": "https://static.tildacdn.one/tild3033-3731-4030-b130-313464643634/file_0000000026ac720.png"
  },
  {
    "id": 25,
    "category": "Мебель и текстиль",
    "name": "Прозрачный зонт",
    "description": "ПВХ и металл",
    "price": 300,
    "image": "https://static.tildacdn.one/tild3036-3935-4637-a633-346237333734/file_000000001568722.png"
  },
  {
    "id": 26,
    "category": "Арки и конструкции",
    "name": "Лодка для церемонии",
    "description": "Для церемонии и фотосессии",
    "price": 5000,
    "image": "https://static.tildacdn.one/tild6661-6439-4938-b965-383764326239/file_000000002a3c71f.png"
  },
  {
    "id": 28,
    "category": "Арки и конструкции",
    "name": "Прямоугольная арка",
    "description": "Белая конструкция, 225 × 250 см",
    "price": 2000,
    "image": "https://static.tildacdn.one/tild6233-6563-4065-a430-313532613033/file_00000000451871f.png"
  },
  {
    "id": 29,
    "category": "Арки и конструкции",
    "name": "Колонны для регистрации",
    "description": "Белые колонны, высота 90 и 150 см",
    "price": 2000,
    "image": "https://static.tildacdn.one/tild3165-3164-4564-b466-316663643434/file_000000007f4071f.png"
  },
  {
    "id": 30,
    "category": "Арки и конструкции",
    "name": "Стенд для плана рассадки",
    "description": "Белый, 115 × 190 см",
    "price": 500,
    "image": "https://static.tildacdn.one/tild3535-6564-4835-b636-366164623039/file_00000000d88071f.png"
  },
  {
    "id": 31,
    "category": "Арки и конструкции",
    "name": "Ширма 290 × 220 см",
    "description": "Белая ширма для фотозоны",
    "price": 2000,
    "image": "https://static.tildacdn.one/tild3734-3439-4235-b237-343732343861/file_00000000c5e071f.png"
  },
  {
    "id": 33,
    "category": "Арки и конструкции",
    "name": "Ротонда",
    "description": "Белая конструкция, 190 × 310 см",
    "price": null,
    "image": "https://static.tildacdn.one/tild3931-6335-4263-b938-343665666134/file_000000006678724.png"
  },
  {
    "id": 34,
    "category": "Арки и конструкции",
    "name": "Арка-скамья",
    "description": "Белая конструкция, 225 × 115 см",
    "price": null,
    "image": "https://static.tildacdn.one/tild3066-6565-4333-b166-633535666663/file_000000009dd871f.png"
  },
  {
    "id": 35,
    "category": "Арки и конструкции",
    "name": "Мольберт для плана рассадки",
    "description": "Белый, 45 × 145 см",
    "price": 500,
    "image": "https://static.tildacdn.one/tild6563-6138-4436-b237-346637383035/file_000000007edc71f.png"
  },
  {
    "id": 36,
    "category": "Арки и конструкции",
    "name": "Декоративная телега 150 см",
    "description": "Телега декоративная для оформления кэнди-бара и декора",
    "price": 3000,
    "image": "https://static.tildacdn.one/tild3736-6231-4962-b434-366362303764/file_00000000a8cc724.png"
  },
  {
    "id": 37,
    "category": "Арки и конструкции",
    "name": "Декоративная телега 100 см",
    "description": "Телега декоративная для оформления кэнди-бара и декора",
    "price": 2000,
    "image": "https://static.tildacdn.one/tild6665-3132-4062-a263-373365636561/file_00000000418c720.png"
  },
  {
    "id": 38,
    "category": "Арки и конструкции",
    "name": "Навигационный указатель",
    "description": "Указатель для навигации и декора",
    "price": 300,
    "image": "https://static.tildacdn.one/tild3032-3339-4863-a163-366366613936/file_00000000d45071f.png"
  },
  {
    "id": 39,
    "category": "Арки и конструкции",
    "name": "Указатель для приветственной зоны",
    "description": "Указатель оформления приветственной зоны",
    "price": 300,
    "image": "https://static.tildacdn.one/tild3137-3533-4966-a132-336265303130/file_000000003060724.png"
  },
  {
    "id": 40,
    "category": "Арки и конструкции",
    "name": "Светлая декоративная бочка",
    "description": "Декоративная бочка для фуршета и декора",
    "price": 500,
    "image": "https://static.tildacdn.one/tild3263-6665-4166-b032-656538303031/file_00000000645c722.png"
  },
  {
    "id": 41,
    "category": "Арки и конструкции",
    "name": "Тёмная декоративная бочка",
    "description": "Декоративная бочка для фуршета и декора",
    "price": 500,
    "image": "https://static.tildacdn.one/tild6532-3935-4637-b266-323235336631/file_00000000cb2471f.png"
  },
  {
    "id": 42,
    "category": "Арки и конструкции",
    "name": "Светлый стол на бочках",
    "description": "Стол на бочках для фуршета и декора",
    "price": 1000,
    "image": "https://static.tildacdn.one/tild3138-3262-4734-b765-643634323466/file_000000007ec471f.png"
  },
  {
    "id": 43,
    "category": "Арки и конструкции",
    "name": "Тёмный стол на бочках",
    "description": "Стол на бочках для фуршета и декора",
    "price": 1000,
    "image": "https://static.tildacdn.one/tild3937-6266-4531-a363-636262343262/file_00000000cba8720.png"
  },
  {
    "id": 44,
    "category": "Арки и конструкции",
    "name": "Комплект «Бочки»",
    "description": "Комплект «Бочки» для фуршета и декора",
    "price": 1500,
    "image": "https://static.tildacdn.one/tild3965-3934-4136-b831-323630366433/file_00000000885c720.png"
  },
  {
    "id": 45,
    "category": "Арки и конструкции",
    "name": "Комплект «Бочки» — второй вариант",
    "description": "Комплект «Бочки» для фуршета и декора",
    "price": 1500,
    "image": "https://static.tildacdn.one/tild3836-3135-4930-a337-656532343465/file_0000000084c0724.png"
  },
  {
    "id": 46,
    "category": "Арки и конструкции",
    "name": "Чёрный подсвечник",
    "description": "Подсвечник для свечей и декора",
    "price": 50,
    "image": "https://static.tildacdn.one/tild3861-3335-4331-a334-313562633865/file_000000008910722.png"
  },
  {
    "id": 47,
    "category": "Арки и конструкции",
    "name": "Стол для десертов",
    "description": "Стол для торта и десертов",
    "price": 1000,
    "image": "https://static.tildacdn.one/tild3430-3263-4865-b239-333838393862/file_000000005fcc71f.png"
  },
  {
    "id": 48,
    "category": "Арки и конструкции",
    "name": "Декоративная клетка",
    "description": "Декоративная клетка для цветов и декора",
    "price": 200,
    "image": "https://static.tildacdn.one/tild3633-3432-4332-b139-663066643166/file_000000008a70720.png"
  },
  {
    "id": 49,
    "category": "Арки и конструкции",
    "name": "Деревянная стойка",
    "description": "Деревянная стойка для подвесного декора и фотозоны",
    "price": 500,
    "image": "https://static.tildacdn.one/tild6133-6536-4963-b334-336336363638/file_00000000418c71f.png"
  },
  {
    "id": 50,
    "category": "Арки и конструкции",
    "name": "Коктейльный стол",
    "description": "Коктейльный стол для фуршета и декора",
    "price": 500,
    "image": "https://static.tildacdn.one/tild3332-3438-4266-b436-613734383737/file_00000000c75c722.png"
  }
];
const coverImage = "https://static.tildacdn.one/tild3363-6361-4239-b234-363837363465/283a7b7e-d176-4258-9.jpeg";
