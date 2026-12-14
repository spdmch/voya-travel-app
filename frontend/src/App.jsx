import worldMapSvg from "./assets/world-map.svg";
import React, { useState, useEffect, useMemo } from 'react';
import {
  Compass, Search, MapPin, Calendar, Users, Star, Heart,
  Plane, Ship, Sparkles, ShoppingBag, Camera, Sun, CheckCircle2,
  X, ArrowRight, Award, Ticket, SlidersHorizontal, Phone, Mail,
  Clock, Utensils, ChevronRight, LogOut, UserCheck,
  LogIn, UserPlus, AlertCircle, Plus, Pencil, Trash2, Shield,
  Image as ImageIcon, Upload, Ban, Crown, Gift, FileDown,
  Bell, Scale, Tag, Copy, Share2, MessageSquare, BarChart3, Globe,
  QrCode, StickyNote, AlertTriangle, TrendingUp
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1, label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, label: 'EUR (€)' },
  UAH: { code: 'UAH', symbol: '₴', rate: 41.5, label: 'UAH (₴)' }
};

const PROMO_CODES = {
  VOYA10: { type: 'percent', value: 10, description: 'Знижка 10% на вартість туру' },
  SUMMER2026: { type: 'percent', value: 15, description: 'Сезонна знижка 15%' },
  WELCOME50: { type: 'fixed', value: 50, description: 'Бонус -$50 для нових мандрівників' }
};

const BOOKING_STATUS_STYLES = {
  'Підтверджено': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Очікує оплати': 'bg-amber-50 text-amber-700 border-amber-200',
  'Завершено': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Скасовано': 'bg-rose-50 text-rose-700 border-rose-200'
};

const LOYALTY_TIERS = [
  {
    name: 'Explorer',
    minMiles: 0,
    maxMiles: 1499,
    cashbackPercent: 10,
    color: 'from-slate-800 to-slate-700',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
    perks: [
      'Нарахування 10% вартості туру у милях',
      'Пріоритетна підтримка консьєрж-сервісу 24/7',
      'Безкоштовне скасування бронювання за 14 днів'
    ]
  },
  {
    name: 'Silver',
    minMiles: 1500,
    maxMiles: 3999,
    cashbackPercent: 12,
    color: 'from-slate-700 via-teal-900 to-slate-800',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
    perks: [
      'Підвищений кешбек 12% милями за кожну подорож',
      'Безкоштовний вибір місць у літаку',
      'Ранній доступ до сезонних розпродажів VOYA'
    ]
  },
  {
    name: 'Gold',
    minMiles: 4000,
    maxMiles: 7999,
    cashbackPercent: 15,
    color: 'from-amber-700 via-amber-600 to-yellow-600',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-300',
    perks: [
      'Преміальний кешбек 15% милями',
      'Доступ до бізнес-залів Lounge Key в аеропортах',
      'Індивідуальний трансфер бізнес-класу у подарунок'
    ]
  },
  {
    name: 'Platinum',
    minMiles: 8000,
    maxMiles: Infinity,
    cashbackPercent: 20,
    color: 'from-slate-950 via-indigo-950 to-teal-950',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    perks: [
      'Максимальний кешбек 20% милями',
      'Персональний тревел-дизайнер 24/7',
      'Гарантований апгрейд категорії номера у готелях 5*'
    ]
  }
];

function resolveLoyaltyTier(miles = 0) {
  return (
    LOYALTY_TIERS.find((t) => miles >= t.minMiles && miles <= t.maxMiles) ||
    LOYALTY_TIERS[0]
  );
}

const INITIAL_TOURS = [
  {
    id: 1,
    title: 'Лазурне узбережжя та вілли Амальфі',
    country: 'Італія',
    region: 'Європа',
    category: 'Відпочинок',
    transport: 'Авіапереліт',
    meals: 'Сніданки та вечері (HB)',
    durationDays: 7,
    price: 1290,
    rating: 4.9,
    reviewsCount: 142,
    mapCoords: { x: 52, y: 40 },
    departures: [
      { date: '2026-07-12', totalSeats: 8 },
      { date: '2026-07-26', totalSeats: 6 },
      { date: '2026-08-09', totalSeats: 10 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1534445867742-43195f401b6c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Панорамні тераси над Тірренським морем, приватний пляжний клуб у Позітано, прогулянка на яхті до острова Капрі та вечірні дегустації.',
    highlights: ['Приватний трансфер з Неаполя', 'Яхтова прогулянка на Капрі', 'Готель 5* з інфініті-басейном'],
    itinerary: [
      { day: 'День 1', title: 'Приліт у Неаполь та трансфер у Позітано', desc: 'Зустріч з водієм, заселення у віллу з видом на море, вітальна вечеря.' },
      { day: 'День 2–3', title: 'Пляжний релакс та Сорренто', desc: 'Відпочинок у приватному пляжному клубі, дегустація справжнього лімончелло.' },
      { day: 'День 4', title: 'Приватна яхта до острова Капрі', desc: 'Морська прогулянка до Блакитного гроту та скель Фаральоні.' },
      { day: 'День 5–7', title: 'Равелло, Амальфі та виліт додому', desc: 'Прогулянка садами Вілли Руфоло, вільний час для шопінгу та трансфер в аеропорт.' }
    ]
  },
  {
    id: 2,
    title: 'Таємниці Кіото та вогні Токіо',
    country: 'Японія',
    region: 'Азія',
    category: 'Екскурсії',
    transport: 'Авіа + Сінкансен',
    meals: 'Сніданки (BB)',
    durationDays: 10,
    price: 2450,
    rating: 5.0,
    reviewsCount: 98,
    mapCoords: { x: 85, y: 42 },
    departures: [
      { date: '2026-07-18', totalSeats: 6 },
      { date: '2026-08-14', totalSeats: 8 },
      { date: '2026-09-20', totalSeats: 10 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Бамбуковий ліс Арашіяма, автентична чайна церемонія з майстрами, швидкісний потяг Сінкансен, нічний Сібуя та краєвид на гору Фудзі.',
    highlights: ['Проїзний JR Pass включено', 'Екскурсія з україномовним гідом', 'Ніч у традиційному рйокані'],
    itinerary: [
      { day: 'День 1–3', title: 'Неоновий Токіо та район Асакуса', desc: 'Храм Сенсо-дзі, оглядовий майданчик Shibuya Sky та гастротур рибним ринком Цукідзі.' },
      { day: 'День 4–5', title: 'Гора Фудзі та гарячі джерела Хаконе', desc: 'Круїз озером Аші, ночівля у традиційному готелі рйокан з онсеном.' },
      { day: 'День 6–8', title: 'Стародавній Кіото та Нара', desc: 'Бамбуковий ліс Арашіяма, Золотий павільйон, чайна церемонія та парк оленів.' },
      { day: 'День 9–10', title: 'Осака та зворотний виліт', desc: 'Вечірній квартал Дотонборі, фінальний шопінг та трансфер до аеропорту Кансай.' }
    ]
  },
  {
    id: 3,
    title: 'Фіорди Півночі: лайнер преміум-класу',
    country: 'Норвегія',
    region: 'Скандинавія',
    category: 'Круїзи',
    transport: 'Круїзний лайнер',
    meals: 'Все включено (AI)',
    durationDays: 8,
    price: 1780,
    rating: 4.9,
    reviewsCount: 116,
    mapCoords: { x: 50, y: 24 },
    departures: [
      { date: '2026-07-10', totalSeats: 12 },
      { date: '2026-07-24', totalSeats: 8 },
      { date: '2026-08-15', totalSeats: 10 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520769669658-f07657f5a307?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Морська експедиція крізь Гейрангер-фіорд, водоспади «Сім сестер», захід у Берген та Олесунн із каютами з власним панорамним балконом.',
    highlights: ['Каюта з балконом на океан', 'Портові збори у вартості', 'Вечірні шоу та SPA на борту'],
    itinerary: [
      { day: 'День 1–2', title: 'Посадка на лайнер та вихід у море', desc: 'Розміщення у каютах з балконом, знайомство з ресторанами та SPA-зоною.' },
      { day: 'День 3–4', title: 'Гейрангер-фіорд та водоспад Сім сестер', desc: 'Прохід наймальовничішим фіордом Норвегії під охороною ЮНЕСКО.' },
      { day: 'День 5–6', title: 'Олесунн та Берген', desc: 'Підйом на оглядову гору Аксла та прогулянка набережною Брюгген.' },
      { day: 'День 7–8', title: 'Ставангер та повернення в порт', desc: 'Екскурсія до скелі Прекестулен та висадка з лайнера.' }
    ]
  },
  {
    id: 4,
    title: 'Термальні джерела Баден-Бадена',
    country: 'Німеччина',
    region: 'Європа',
    category: 'Оздоровлення',
    transport: 'Авіа + Трансфер',
    meals: 'Дієтичне харчування (FB)',
    durationDays: 9,
    price: 1540,
    rating: 4.8,
    reviewsCount: 74,
    mapCoords: { x: 50, y: 34 },
    departures: [
      { date: '2026-07-15', totalSeats: 6 },
      { date: '2026-08-05', totalSeats: 6 },
      { date: '2026-09-02', totalSeats: 8 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Індивідуальна wellness-програма відновлення, термальні комплекси Каракалла, релакс-терапія та прогулянки заповідним лісом Шварцвальд.',
    highlights: ['Консультація велнес-лікаря', 'Безлімітний вхід у терми', 'Програма детоксу та масажів']
  },
  {
    id: 5,
    title: 'Тиждень високої моди в Мілані',
    country: 'Італія',
    region: 'Європа',
    category: 'Шопінг',
    transport: 'Авіапереліт',
    meals: 'Сніданки (BB)',
    durationDays: 5,
    price: 980,
    rating: 4.7,
    reviewsCount: 63,
    mapCoords: { x: 49, y: 37 },
    departures: [
      { date: '2026-07-17', totalSeats: 5 },
      { date: '2026-08-21', totalSeats: 6 },
      { date: '2026-09-18', totalSeats: 4 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Шопінг у знаменитому Квадраті моди з персональним фешн-стилістом, VIP-картка знижок в аутлет Serravalle та аперитив біля Дуомо.',
    highlights: ['4 години з персональним стилістом', 'VIP-трансфер до Serravalle', 'Допомога з оформленням Tax Free']
  },
  {
    id: 6,
    title: 'Приватний атол та водні вілли',
    country: 'Мальдіви',
    region: 'Океанія',
    category: 'Відпочинок',
    transport: 'Авіа + Гідролітак',
    meals: 'Ультра Все включено (UAI)',
    durationDays: 7,
    price: 3150,
    rating: 5.0,
    reviewsCount: 185,
    mapCoords: { x: 68, y: 63 },
    departures: [
      { date: '2026-07-20', totalSeats: 4 },
      { date: '2026-08-10', totalSeats: 6 },
      { date: '2026-09-05', totalSeats: 6 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Білосніжні лагуни Індійського океану, живий кораловий риф біля сходинок вашої вілли та романтична вечеря на піщаній косі.',
    highlights: ['Вілла на воді з басейном', 'Трансфер на гідролітаку', 'Снорклінг з черепахами та мантами']
  },
  {
    id: 7,
    title: 'Скандинавська казка та Північне сяйво',
    country: 'Ісландія',
    region: 'Скандинавія',
    category: 'Екскурсії',
    transport: 'Авіа + Позашляховик',
    meals: 'Сніданки (BB)',
    durationDays: 6,
    price: 2120,
    rating: 4.9,
    reviewsCount: 91,
    mapCoords: { x: 41, y: 21 },
    departures: [
      { date: '2026-08-25', totalSeats: 7 },
      { date: '2026-09-14', totalSeats: 8 },
      { date: '2026-10-04', totalSeats: 8 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Блакитна лагуна, Золоте кільце гейзерів, чорні базальтові пляжі Віка, льодовикова лагуна Йокульсарлон та полювання за Aurora Borealis.',
    highlights: ['Вхідний квиток у Blue Lagoon', 'Джип-тур до льодовиків', 'Нічні виїзди на Північне сяйво']
  },
  {
    id: 8,
    title: 'Середземноморська перлина: Барселона — Рим',
    country: 'Іспанія / Італія',
    region: 'Європа',
    category: 'Круїзи',
    transport: 'Круїзний лайнер',
    meals: 'Повний пансіон (FB+)',
    durationDays: 7,
    price: 1390,
    rating: 4.8,
    reviewsCount: 129,
    mapCoords: { x: 47, y: 39 },
    departures: [
      { date: '2026-07-11', totalSeats: 10 },
      { date: '2026-08-01', totalSeats: 10 },
      { date: '2026-08-22', totalSeats: 12 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Барселона, Пальма-де-Майорка, Марсель, Генуя та Рим за одну подорож на сучасному лайнері без валіз і переїздів між готелями.',
    highlights: ['5 міст за 7 днів', 'Ресторани високої кухні', 'Оглядові екскурсії в портах']
  }

  ,
  {
    id: 9,
    title: 'Лазурний берег: Канни та Сен-Тропе',
    country: 'Франція',
    region: 'Європа',
    category: 'Відпочинок',
    transport: 'Авіапереліт',
    meals: 'Сніданки (BB)',
    durationDays: 6,
    price: 1690,
    rating: 4.9,
    reviewsCount: 98,
    mapCoords: { x: 49, y: 38 },
    imageUrl: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=1200&q=80',
    description: 'Бутік-готель на набережній Круазетт, приватні пляжні клуби, прогулянка до Монако та вечірній променад у Сен-Тропе.',
    highlights: ['Вид на Середземне море', 'Екскурсія в Монако та Ез', 'Пляжний клуб у Сен-Тропе']
  },
  {
    id: 10,
    title: 'Санторіні: заходи сонця в Ії',
    country: 'Греція',
    region: 'Європа',
    category: 'Відпочинок',
    transport: 'Авіапереліт',
    meals: 'Сніданки та вечері (HB)',
    durationDays: 7,
    price: 1450,
    rating: 5.0,
    reviewsCount: 164,
    mapCoords: { x: 56, y: 44 },
    imageUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    description: 'Білосніжні печерні вілли над кальдерою, приватний катамаран на заході сонця та дегустація вулканічних вин.',
    highlights: ['Вілла з джакузі над кальдерою', 'Круїз на катамарані', 'Дегустація на виноробні Santo Wines']
  },
  {
    id: 11,
    title: 'Балі: джунглі Убуда та океан Нуса-Дуа',
    country: 'Індонезія',
    region: 'Азія',
    category: 'Відпочинок',
    transport: 'Авіапереліт',
    meals: 'Сніданки (BB)',
    durationDays: 10,
    price: 1890,
    rating: 4.9,
    reviewsCount: 129,
    mapCoords: { x: 81, y: 63 },
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    description: 'Рисові тераси Тегалаланг, вілла з інфініті-басейном у тропічному лісі та 5 днів релаксу на узбережжі Індійського океану.',
    highlights: ['Вілла в джунглях Убуда', 'Храм Улувату на скелі', 'Приватний трансфер та гід']
  },
  {
    id: 12,
    title: 'Сейшельський рай: острів Праслен та Ла-Діг',
    country: 'Сейшели',
    region: 'Океанія',
    category: 'Відпочинок',
    transport: 'Авіа + Пором',
    meals: 'Сніданки та вечері (HB)',
    durationDays: 8,
    price: 2790,
    rating: 5.0,
    reviewsCount: 87,
    mapCoords: { x: 64, y: 61 },
    imageUrl: 'https://images.unsplash.com/photo-1589979481223-deb893043163?auto=format&fit=crop&w=1200&q=80',
    description: 'Гранітні валуни пляжу Анс Сурс д’Аржан, заповідник Валле-де-Ме та відокремлені бухти з бірюзовою водою.',
    highlights: ['Пляж Анс Сурс д’Аржан', 'Снорклінг біля коралових рифів', 'Бутік-резорт на березі']
  },
  {
    id: 13,
    title: 'Дубай та пустеля Руб-ель-Халі',
    country: 'ОАЕ',
    region: 'Азія',
    category: 'Відпочинок',
    transport: 'Авіапереліт',
    meals: 'Сніданки та вечері (HB)',
    durationDays: 6,
    price: 1580,
    rating: 4.8,
    reviewsCount: 112,
    mapCoords: { x: 63, y: 47 },
    imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    description: 'Панорамний готель у Dubai Marina, вечеря у пустельному оазисі під зорями та квитки на оглядовий майданчик Burj Khalifa.',
    highlights: ['Сафарі на джипах у пустелі', 'Вечеря біля фонтанів Дубая', 'Приватний пляж готелю 5*']
  },
  {
    id: 14,
    title: 'Імператорський Рим та пагорби Тоскани',
    country: 'Італія',
    region: 'Європа',
    category: 'Екскурсії',
    transport: 'Авіа + Швидкісний потяг',
    meals: 'Сніданки (BB)',
    durationDays: 7,
    price: 1340,
    rating: 4.9,
    reviewsCount: 153,
    mapCoords: { x: 51, y: 40 },
    imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80',
    description: 'Приватний вхід у Ватикан та Колізей без черг, галерея Уффіці у Флоренції та дегустація вин у долині К’янті.',
    highlights: ['Ватикан і Колізей з гідом', 'Дегустація вин у Тоскані', 'Швидкісний потяг Frecciarossa']
  },
  {
    id: 15,
    title: 'Магія Марокко: Марракеш та Сахара',
    country: 'Марокко',
    region: 'Європа',
    category: 'Екскурсії',
    transport: 'Авіа + Позашляховик',
    meals: 'Сніданки та вечері (HB)',
    durationDays: 8,
    price: 1420,
    rating: 4.9,
    reviewsCount: 91,
    mapCoords: { x: 45, y: 45 },
    imageUrl: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1200&q=80',
    description: 'Автентичні ріади у старій медині Марракеша, касба Айт-Бен-Хадду та ніч у розкішному глемпінгу серед дюн Мерзуги.',
    highlights: ['Ніч у люкс-кемпі в Сахарі', 'Сад Мажорель у Марракеші', 'Караван верблюдів на світанку']
  },
  {
    id: 16,
    title: 'Загадки Перу: Мачу-Пікчу та Куско',
    country: 'Перу',
    region: 'Азія',
    category: 'Екскурсії',
    transport: 'Авіа + Панорамний потяг',
    meals: 'Сніданки (BB)',
    durationDays: 10,
    price: 2680,
    rating: 5.0,
    reviewsCount: 74,
    mapCoords: { x: 28, y: 64 },
    imageUrl: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=80',
    description: 'Священна долина інків, поїздка панорамним потягом Vistadome до цитаделі Мачу-Пікчу та різнокольорові гори Вінікунка.',
    highlights: ['Світанок на Мачу-Пікчу', 'Панорамний потяг крізь Анди', 'Екскурсія колоніальним Куско']
  },
  {
    id: 17,
    title: 'Сінгапур та хмарочоси майбутнього',
    country: 'Сінгапур',
    region: 'Азія',
    category: 'Екскурсії',
    transport: 'Авіапереліт',
    meals: 'Сніданки (BB)',
    durationDays: 6,
    price: 2190,
    rating: 4.9,
    reviewsCount: 83,
    mapCoords: { x: 78, y: 58 },
    imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
    description: 'Футуристичні сади Gardens by the Bay, вечірнє світлове шоу біля Marina Bay Sands та гастротур кварталами Чайнатауна.',
    highlights: ['Квитки у Cloud Forest та SkyPark', 'Нічне сафарі в Сінгапурі', 'Острів розваг Сентоза']
  },
  {
    id: 18,
    title: 'Скарби Шотландії: Единбург та острів Скай',
    country: 'Велика Британія',
    region: 'Європа',
    category: 'Екскурсії',
    transport: 'Авіа + Мінівен',
    meals: 'Сніданки (BB)',
    durationDays: 7,
    price: 1620,
    rating: 4.8,
    reviewsCount: 68,
    mapCoords: { x: 46, y: 31 },
    imageUrl: 'https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&w=1200&q=80',
    description: 'Королівська миля Единбурга, віадук Гленфіннан, туманні скелі острова Скай та дегустація односолодового віскі.',
    highlights: ['Замок Единбурга та Лох-Несс', 'Маршрут поїзда Гоґвортс-експрес', 'Дегустація на віскікурні Talisker']
  },
  {
    id: 19,
    title: 'Грецькі острови: круїз Егейським морем',
    country: 'Греція / Туреччина',
    region: 'Європа',
    category: 'Круїзи',
    transport: 'Круїзний лайнер',
    meals: 'Все включено (AI)',
    durationDays: 7,
    price: 1490,
    rating: 4.9,
    reviewsCount: 119,
    mapCoords: { x: 56, y: 43 },
    imageUrl: 'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1200&q=80',
    description: 'Афіни, Міконос, Родос, Санторіні та стародавній Ефес на сучасному лайнері з вечірніми шоу та панорамними ресторанами.',
    highlights: ['5 портів за 7 днів', 'Каюта з панорамним видом', 'Екскурсія в античний Ефес']
  },
  {
    id: 20,
    title: 'Карибська симфонія: Багами та Ямайка',
    country: 'Багами / Ямайка',
    region: 'Океанія',
    category: 'Круїзи',
    transport: 'Круїзний лайнер',
    meals: 'Ультра Все включено (UAI)',
    durationDays: 9,
    price: 2390,
    rating: 4.9,
    reviewsCount: 95,
    mapCoords: { x: 25, y: 49 },
    imageUrl: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=80',
    description: 'Приватний острів круїзної компанії на Багамах, водоспади річки Данн на Ямайці та бірюзові лагуни Кайманових островів.',
    highlights: ['Приватний пляжний день на Багамах', 'Каюта з балконом на океан', 'Водні гірки та аквапарк на борту']
  },
  {
    id: 21,
    title: 'Балтійські столиці та шведські шхери',
    country: 'Швеція / Фінляндія',
    region: 'Скандинавія',
    category: 'Круїзи',
    transport: 'Круїзний лайнер',
    meals: 'Сніданки та вечері (HB)',
    durationDays: 6,
    price: 1180,
    rating: 4.8,
    reviewsCount: 82,
    mapCoords: { x: 53, y: 28 },
    imageUrl: 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&w=1200&q=80',
    description: 'Стокгольм, Гельсінкі, Таллінн та Копенгаген із мальовничим проходженням тисячі островів Стокгольмського архіпелагу.',
    highlights: ['4 північні столиці за 1 круїз', 'Прохід через архіпелаг на світанку', 'Скандинавська гастрономія на борту']
  },
  {
    id: 22,
    title: 'Аляска: льодовики та кити',
    country: 'США / Канада',
    region: 'Скандинавія',
    category: 'Круїзи',
    transport: 'Круїзний лайнер',
    meals: 'Повний пансіон (FB+)',
    durationDays: 8,
    price: 2540,
    rating: 5.0,
    reviewsCount: 64,
    mapCoords: { x: 14, y: 26 },
    imageUrl: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80',
    description: 'Вихід із Ванкувера через Внутрішній прохід до льодовика Хаббард, спостереження за горбатими китами та історичний Джуно.',
    highlights: ['Підхід до льодовика Хаббард', 'Спостереження за китами з палуби', 'Лекції полярних натуралістів']
  },
  {
    id: 23,
    title: 'Альпійський детокс у Швейцарії',
    country: 'Швейцарія',
    region: 'Європа',
    category: 'Оздоровлення',
    transport: 'Авіа + Панорамний потяг',
    meals: 'Дієтичне харчування (FB)',
    durationDays: 7,
    price: 2890,
    rating: 5.0,
    reviewsCount: 59,
    mapCoords: { x: 49, y: 37 },
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
    description: 'Термальні басейни Лейкербада з видом на засніжені Альпи, чекап організму, дихальні практики та гірські прогулянки.',
    highlights: ['Відкриті термальні басейни в горах', 'Індивідуальна wellness-діагностика', 'Потяг Glacier Express']
  },
  {
    id: 24,
    title: 'Аюрведа та йога-ретрит у Кералі',
    country: 'Індія',
    region: 'Азія',
    category: 'Оздоровлення',
    transport: 'Авіапереліт',
    meals: 'Аюрведичне меню (FB)',
    durationDays: 10,
    price: 1650,
    rating: 4.9,
    reviewsCount: 77,
    mapCoords: { x: 69, y: 54 },
    imageUrl: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    description: 'Сертифікований аюрведичний курорт біля Аравійського моря, щоденні процедури Панчакарма, ранкова йога та круїз каналами Алеппі.',
    highlights: ['Консультація лікаря аюрведи', 'Щоденні масажі та йога', 'Прогулянка на хаусботі в Кералі']
  },
  {
    id: 25,
    title: 'Термальні купальні Будапешта та Хевіза',
    country: 'Угорщина',
    region: 'Європа',
    category: 'Оздоровлення',
    transport: 'Потяг / Індивідуальний трансфер',
    meals: 'Сніданки та вечері (HB)',
    durationDays: 6,
    price: 890,
    rating: 4.8,
    reviewsCount: 134,
    mapCoords: { x: 54, y: 36 },
    imageUrl: 'https://images.unsplash.com/photo-1551867633-194f125bddfa?auto=format&fit=crop&w=1200&q=80',
    description: 'Купання в найбільшому термальному озері Європи Хевіз, релакс у купальнях Сечені та вечірній круїз по Дунаю.',
    highlights: ['Абонемент на озеро Хевіз', 'SPA-пакет у купальнях Геллерт', 'Комфортний трансфер без перельотів']
  },
  {
    id: 26,
    title: 'Таласотерапія на узбережжі Бретані',
    country: 'Франція',
    region: 'Європа',
    category: 'Оздоровлення',
    transport: 'Авіа + TGV',
    meals: 'Сніданки та вечері (HB)',
    durationDays: 7,
    price: 1940,
    rating: 4.9,
    reviewsCount: 52,
    mapCoords: { x: 46, y: 36 },
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    description: 'Океанічна таласотерапія в Сен-Мало, обгортання ламінарією, басейни з підігрітою морською водою та прогулянки до Мон-Сен-Мішель.',
    highlights: ['Курс морської таласотерапії', 'Екскурсія в абатство Мон-Сен-Мішель', 'Готель 5* на березі Атлантики']
  },
  {
    id: 27,
    title: 'Haute Couture вікенд у Парижі',
    country: 'Франція',
    region: 'Європа',
    category: 'Шопінг',
    transport: 'Авіапереліт',
    meals: 'Сніданки (BB)',
    durationDays: 5,
    price: 1350,
    rating: 4.9,
    reviewsCount: 108,
    mapCoords: { x: 48, y: 36 },
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    description: 'Шопінг-супровід на авеню Монтень та у Galeries Lafayette з VIP-лаунжем, Tax-Free оформлення та поїздка в La Vallée Village.',
    highlights: ['VIP-картка в Galeries Lafayette', 'Трансфер в аутлет La Vallée Village', 'Консультація паризького стиліста']
  },
  {
    id: 28,
    title: 'Сеул: K-Beauty, мода та люкс-бутіки',
    country: 'Південна Корея',
    region: 'Азія',
    category: 'Шопінг',
    transport: 'Авіапереліт',
    meals: 'Сніданки (BB)',
    durationDays: 7,
    price: 2150,
    rating: 4.9,
    reviewsCount: 86,
    mapCoords: { x: 85, y: 41 },
    imageUrl: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1200&q=80',
    description: 'Флагманські бутіки району Каннам та Апкучжон, персональний підбір догляду у преміальних K-Beauty студіях та дизайнерський квартал Сонсу.',
    highlights: ['Персональний K-Beauty чекап шкіри', 'Шопінг-тур районами Каннам та Сонсу', 'Миттєве повернення Tax-Free']
  },
  {
    id: 29,
    title: 'Лондон: Бонд-стріт, Harrods та Севіл-Роу',
    country: 'Велика Британія',
    region: 'Європа',
    category: 'Шопінг',
    transport: 'Авіапереліт',
    meals: 'Сніданки (BB)',
    durationDays: 5,
    price: 1590,
    rating: 4.8,
    reviewsCount: 93,
    mapCoords: { x: 47, y: 34 },
    imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    description: 'Приватний шопінг у легендарному універмазі Harrods, бутіки New Bond Street та виїзд потягом до аутлет-містечка Bicester Village.',
    highlights: ['VIP-доступ у Bicester Village', 'After-tea у готелі в центрі Лондона', 'Персональний шопер на 1 день']
  },
  {
    id: 30,
    title: 'Нью-Йорк: П’ята авеню та бутіки Сохо',
    country: 'США',
    region: 'Азія',
    category: 'Шопінг',
    transport: 'Авіапереліт',
    meals: 'Сніданки (BB)',
    durationDays: 6,
    price: 2290,
    rating: 4.9,
    reviewsCount: 101,
    mapCoords: { x: 24, y: 39 },
    imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
    description: 'Флагмани Saks Fifth Avenue та Bergdorf Goodman, концепт-стори Сохо та поїздка у найбільший преміум-аутлет Woodbury Common.',
    highlights: ['Поїздка у Woodbury Common Outlets', 'Шопінг-гід по Сохо та П’ятій авеню', 'Готель на Мангеттені біля Централ-парку']
  }
];

const INITIAL_TEXT_REVIEWS = {
  1: [
    { id: 'r1', author: 'Марина Л.', rating: 5, date: '18.06.2026', text: 'Неймовірні краєвиди з тераси вілли в Позітано! Яхтова прогулянка на Капрі — найкращий день відпустки.' },
    { id: 'r2', author: 'Олександр К.', rating: 5, date: '02.07.2026', text: 'Організація на найвищому рівні, трансфер чекав рівно за розкладом.' }
  ],
  2: [
    { id: 'r3', author: 'Ірина В.', rating: 5, date: '10.06.2026', text: 'Японія перевершила всі очікування. Сінкансен і ніч у рйокані біля Фудзі — абсолютний захват!' }
  ],
  6: [
    { id: 'r4', author: 'Дмитро та Софія', rating: 5, date: '25.06.2026', text: 'Справжній рай на землі. Риф просто біля сходинок водної вілли, бачили черепах щодня.' }
  ]
};

function getTourItinerary(tour) {
  if (Array.isArray(tour?.itinerary) && tour.itinerary.length > 0) {
    return tour.itinerary;
  }
  const midDay = Math.max(2, Math.floor((tour?.durationDays || 7) / 2));
  return [
    {
      day: 'День 1',
      title: `Прибуття в ${tour?.country || 'пункт призначення'} та трансфер`,
      desc: 'Зустріч в аеропорту з представником VOYA, приватний трансфер у готель та відпочинок.'
    },
    {
      day: `День 2–${midDay}`,
      title: 'Основна екскурсійна та релакс-програма',
      desc: tour?.description || 'Насичена програма подорожі згідно з обраним форматом відпочинку.'
    },
    {
      day: `День ${midDay + 1}–${tour?.durationDays || 7}`,
      title: 'Вільний час, гастрономія та зворотний виліт',
      desc: 'Вільний час для самостійних прогулянок, сувенірів та комфортний трансфер в аеропорт.'
    }
  ];
}

function getTourDepartures(tour) {
  if (Array.isArray(tour?.departures) && tour.departures.length > 0) {
    return tour.departures;
  }
  const dayOffset = (tour?.id || 1) * 3;
  return [
    { date: `2026-07-${String(10 + (dayOffset % 15)).padStart(2, '0')}`, totalSeats: 8 },
    { date: `2026-08-${String(5 + (dayOffset % 20)).padStart(2, '0')}`, totalSeats: 6 },
    { date: `2026-09-${String(12 + (dayOffset % 14)).padStart(2, '0')}`, totalSeats: 10 }
  ];
}
function getTourRegion(tour) {
  if (tour?.region) return tour.region;
  const c = (tour?.country || '').toLowerCase();
  if (c.includes('норвег') || c.includes('ісланд') || c.includes('швец') || c.includes('фінлянд') || c.includes('канада') || c.includes('аляск')) {
    return 'Скандинавія';
  }
  if (c.includes('япон') || c.includes('сінгапур') || c.includes('індонез') || c.includes('балі') || c.includes('оае') || c.includes('коре') || c.includes('інді') || c.includes('перу') || c.includes('сша')) {
    return 'Азія';
  }
  if (c.includes('мальдив') || c.includes('сейшел') || c.includes('багам') || c.includes('ямайк')) {
    return 'Океанія';
  }
  return 'Європа';
}
const DESTINATIONS = [
  {
    region: 'Європа',
    subtitle: 'Італія, Іспанія, Німеччина',
    toursCount: 4,
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80'
  },
  {
    region: 'Скандинавія',
    subtitle: 'Норвегія, Ісландія',
    toursCount: 2,
    image: 'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?auto=format&fit=crop&w=900&q=80'
  },
  {
    region: 'Азія',
    subtitle: 'Японія, Сінгапур',
    toursCount: 1,
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=900&q=80'
  },
  {
    region: 'Океанія',
    subtitle: 'Мальдіви, Сейшели',
    toursCount: 1,
    image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80'
  }
];

const CATEGORIES = [
  { name: 'Всі', icon: Compass },
  { name: 'Відпочинок', icon: Sun },
  { name: 'Екскурсії', icon: Camera },
  { name: 'Круїзи', icon: Ship },
  { name: 'Оздоровлення', icon: Sparkles },
  { name: 'Шопінг', icon: ShoppingBag }
];

// --- VALIDATION & QR HELPERS ---
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function validateEmail(email) {
  if (!email || !email.trim()) return 'Введіть електронну пошту';
  if (!EMAIL_REGEX.test(email.trim())) {
    return 'Введіть коректний email у форматі name@domain.com';
  }
  return '';
}

function formatPhoneInput(raw) {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    digits = '38' + digits;
  }
  if (digits.length > 12) {
    digits = digits.slice(0, 12);
  }
  if (!digits) return '';
  if (digits.startsWith('380')) {
    const p1 = digits.slice(3, 5);
    const p2 = digits.slice(5, 8);
    const p3 = digits.slice(8, 10);
    const p4 = digits.slice(10, 12);
    let res = '+380';
    if (p1) res += ` (${p1}`;
    if (p1.length === 2) res += ')';
    if (p2) res += ` ${p2}`;
    if (p3) res += `-${p3}`;
    if (p4) res += `-${p4}`;
    return res;
  }
  return '+' + digits;
}

function validatePhone(phone) {
  const digits = (phone || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 12) {
    return `Номер телефону має містити 10–12 цифр (зараз введено: ${digits.length})`;
  }
  return '';
}

function getInitials(name) {
  if (!name) return 'VY';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function getSavedStorageKey(userObj) {
  return userObj?.email ? `voya_saved_${userObj.email.toLowerCase()}` : 'voya_saved_guest';
}

function loadSavedIdsForUser(userObj) {
  try {
    const raw = localStorage.getItem(getSavedStorageKey(userObj));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getReferralCodeForUser(userObj) {
  if (!userObj?.email) return 'VOYA-FRIEND';
  const prefix = userObj.email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6);
  return `VOYA-${prefix || 'VIP'}26`;
}

function QrCodeSvg({ value, size = 132 }) {
  return (
    <img
      src={`https://api.qrserver.com/v1/create-qr-code/?size=${size * 2}x${size * 2}&margin=6&data=${encodeURIComponent(value || '')}`}
      alt="QR Code"
      width={size}
      height={size}
      className="rounded-xl bg-white p-1"
    />
  );
}

// --- VOUCHER GENERATOR WITH QR & PRINT PDF ---
function downloadElectronicVoucher(booking, userObj) {
  const qrPayload = encodeURIComponent(`VOYA-VOUCHER|${booking.id}|${booking.startDate}|${booking.customerEmail || ''}`);
  const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${qrPayload}`;

  const voucherHtml = `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
  <title>Ваучер VOYA — ${booking.id}</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f1f5f9; padding: 32px; color: #0f172a; }
    .card { max-width: 740px; margin: 0 auto; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08); border: 1px solid #e2e8f0; }
    .header { background: linear-gradient(135deg, #0d9488, #0f172a); color: #fff; padding: 28px 32px; display: flex; justify-content: space-between; align-items: center; }
    .brand { font-size: 26px; font-weight: 900; letter-spacing: 1px; }
    .sub { font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #99f6e4; }
    .code { background: rgba(255,255,255,0.15); padding: 8px 14px; border-radius: 10px; font-family: monospace; font-size: 15px; font-weight: bold; }
    .body { padding: 32px; }
    .top-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 20px; margin-bottom: 24px; }
    .title { font-size: 22px; font-weight: 800; margin: 0 0 6px; }
    .country { color: #0d9488; font-weight: 700; font-size: 14px; }
    .qr-box { text-align: center; background: #f8fafc; padding: 10px; border-radius: 14px; border: 1px solid #e2e8f0; }
    .qr-label { font-size: 10px; font-weight: 700; color: #64748b; margin-top: 4px; font-family: monospace; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }
    .box { background: #f8fafc; padding: 14px 18px; border-radius: 12px; border: 1px solid #e2e8f0; }
    .label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 700; margin-bottom: 4px; }
    .val { font-size: 15px; font-weight: 700; color: #0f172a; }
    .total { background: #f0fdfa; border: 1px solid #99f6e4; padding: 18px 22px; border-radius: 14px; display: flex; justify-content: space-between; align-items: center; }
    .footer { background: #f8fafc; padding: 18px 32px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; }
    .print-btn { background: #0d9488; color: #fff; border: none; padding: 10px 18px; border-radius: 10px; font-weight: 700; cursor: pointer; }
    @media print { .print-btn { display: none; } body { background: #fff; padding: 0; } }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div>
        <div class="brand">VOYA</div>
        <div class="sub">Electronic Travel Voucher</div>
      </div>
      <div class="code">${booking.id}</div>
    </div>
    <div class="body">
      <div class="top-row">
        <div>
          <div class="title">${booking.tourTitle}</div>
          <div class="country">Напрямок: ${booking.country}</div>
        </div>
        <div class="qr-box">
          <img src="${qrImgUrl}" width="110" height="110" alt="QR ${booking.id}" />
          <div class="qr-label">${booking.id}</div>
        </div>
      </div>
      <div class="grid">
        <div class="box">
          <div class="label">Турист / Платник</div>
          <div class="val">${booking.customerName || userObj?.name || 'Клієнт VOYA'}</div>
          <div style="font-size:12px;color:#475569;margin-top:2px;">${booking.customerEmail || userObj?.email || ''}</div>
        </div>
        <div class="box">
          <div class="label">Дата вильоту</div>
          <div class="val">${booking.startDate}</div>
        </div>
        <div class="box">
          <div class="label">Кількість гостей</div>
          <div class="val">${booking.guests} ос.</div>
        </div>
        <div class="box">
          <div class="label">Страхування</div>
          <div class="val">${booking.insurance ? 'Повне медичне (включено)' : 'Базове'}</div>
        </div>
      </div>
      <div class="total">
        <div>
          <div class="label" style="color:#0f766e;">Статус: ${booking.status}</div>
          <div style="font-size:13px;color:#334155;">Офіційне QR-підтвердження бронювання VOYA Travel</div>
        </div>
        <div style="font-size:24px;font-weight:900;color:#0d9488;">$${Number(booking.totalPrice).toLocaleString()}</div>
      </div>
    </div>
    <div class="footer">
      <span>Підтримка 24/7: +380 (800) 300-88-90 • concierge@voya.travel</span>
      <button class="print-btn" onclick="window.print()">Роздрукувати / PDF</button>
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob([voucherHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `VOYA-Voucher-${booking.id}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function AvatarBadge({ user, size = 'sm' }) {
  const dims =
    size === 'lg'
      ? 'w-20 h-20 text-2xl rounded-3xl'
      : size === 'md'
      ? 'w-14 h-14 text-lg rounded-2xl'
      : 'w-8 h-8 text-xs rounded-xl';

  if (user?.avatarUrl) {
    return (
      <img
        src={user.avatarUrl}
        alt={user.name}
        className={`${dims} object-cover border border-slate-200 shrink-0`}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    );
  }

  return (
    <div
      className={`${dims} bg-gradient-to-br from-teal-600 to-emerald-500 text-white font-black flex items-center justify-center shrink-0`}
    >
      {getInitials(user?.name)}
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [tours, setTours] = useState(INITIAL_TOURS);
  const [backendConnected, setBackendConnected] = useState(false);

  // Currency Switcher
  const [currency, setCurrency] = useState(() => {
    try {
      return localStorage.getItem('voya_currency') || 'USD';
    } catch {
      return 'USD';
    }
  });

  const formatMoney = (usdAmount) => {
    const cur = CURRENCIES[currency] || CURRENCIES.USD;
    const converted = Math.round((Number(usdAmount) || 0) * cur.rate);
    return `${cur.symbol}${converted.toLocaleString()}`;
  };

  // Filters
  const [selectedCategory, setSelectedCategory] = useState('Всі');
  const [selectedRegion, setSelectedRegion] = useState('Всі');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(5000);
  const [sortBy, setSortBy] = useState('popular');

  // Compare Tours (up to 3)
  const [compareIds, setCompareIds] = useState([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  // Price & Seat Alerts (Watched Tours by User)
  const [watchedTourIds, setWatchedTourIds] = useState(() => {
    try {
      const savedUser = JSON.parse(localStorage.getItem("voya_current_user") || "null");
      const key = `voya_watched_tours_${(savedUser?.email || "guest").trim().toLowerCase()}`;
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Interactive Map Active Pin
  const [selectedMapTourId, setSelectedMapTourId] = useState(1);
  const [mapRegionFocus, setMapRegionFocus] = useState("all");
  const [mapZoom, setMapZoom] = useState(1);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const [mapDragStart, setMapDragStart] = useState(null);
  const [geoCache, setGeoCache] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("voya_geo_cache") || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const missingCountries = Array.from(
      new Set(
        tours
          .map((t) => (t.country || "").split("/")[0].trim())
          .filter((c) => c && !geoCache[c.toLowerCase()])
      )
    );
    if (missingCountries.length === 0) return;

    let cancelled = false;
    (async () => {
      const updates = {};
      for (const countryName of missingCountries) {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=uk,en&q=${encodeURIComponent(countryName)}`
          );
          const data = await res.json();
          if (Array.isArray(data) && data[0]?.lat && data[0]?.lon) {
            updates[countryName.toLowerCase()] = {
              lat: parseFloat(data[0].lat),
              lng: parseFloat(data[0].lon)
            };
          }
        } catch {}
      }
      if (!cancelled && Object.keys(updates).length > 0) {
        setGeoCache((prev) => {
          const next = { ...prev, ...updates };
          try {
            localStorage.setItem("voya_geo_cache", JSON.stringify(next));
          } catch {}
          return next;
        });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [tours, geoCache]);

  const getRealWorldCoords = (tour) => {
    const primaryCountry = (tour?.country || "").split("/")[0].trim().toLowerCase();
    const cached = geoCache[primaryCountry];
    let lat = null, lng = null;

    if (typeof tour?.lat === "number" && typeof tour?.lng === "number") {
      lat = tour.lat; lng = tour.lng;
    } else if (cached && typeof cached.lat === "number" && typeof cached.lng === "number") {
      lat = cached.lat; lng = cached.lng;
    } else {
      const title = (tour?.title || "").toLowerCase();
      const country = (tour?.country || "").toLowerCase();
      if (title.includes("амальфі") || title.includes("рим") || country.includes("італія")) { lat = 41.9; lng = 12.5; }
      else if (title.includes("кіото") || title.includes("токіо") || country.includes("японія")) { lat = 35.7; lng = 139.7; }
      else if (country.includes("норвегія")) { lat = 60.4; lng = 5.3; }
      else if (country.includes("німеччина")) { lat = 48.1; lng = 11.6; }
      else if (country.includes("мальдіви")) { lat = 3.2; lng = 73.2; }
      else if (country.includes("ісландія")) { lat = 64.9; lng = -19.0; }
      else if (country.includes("іспанія")) { lat = 40.4; lng = -3.7; }
      else if (country.includes("франція")) { lat = 46.6; lng = 2.3; }
      else if (country.includes("греція") || country.includes("туреччина")) { lat = 37.9; lng = 23.7; }
      else if (country.includes("індонезія")) { lat = -8.4; lng = 115.2; }
      else if (country.includes("сейшели")) { lat = -4.6; lng = 55.4; }
      else if (country.includes("оае")) { lat = 25.2; lng = 55.3; }
      else if (country.includes("марокко")) { lat = 31.6; lng = -8.0; }
      else if (country.includes("перу")) { lat = -13.5; lng = -71.9; }
      else if (country.includes("сінгапур")) { lat = 1.35; lng = 103.8; }
      else if (country.includes("велика британія")) { lat = 51.5; lng = -0.1; }
      else if (country.includes("багами") || country.includes("ямайка")) { lat = 25.0; lng = -77.4; }
      else if (country.includes("швеція") || country.includes("фінляндія")) { lat = 60.2; lng = 24.9; }
      else if (country.includes("канада")) { lat = 51.1; lng = -115.5; }
      else if (country.includes("сша")) { lat = 37.8; lng = -122.4; }
      else if (country.includes("швейцарія")) { lat = 46.8; lng = 8.2; }
      else if (country.includes("індія")) { lat = 26.9; lng = 75.8; }
      else if (country.includes("угорщина")) { lat = 47.5; lng = 19.0; }
      else if (country.includes("південна корея")) { lat = 37.5; lng = 127.0; }
      else { lat = 25; lng = 15; }
    }

    const jitterAngle = ((Number(tour?.id) || 1) * 137.5) * (Math.PI / 180);
    const jitterRadius = ((Number(tour?.id) || 1) % 3) * 0.5;
    const x = ((lng + 180) / 360) * 100 + Math.cos(jitterAngle) * jitterRadius;
    const y = ((90 - lat) / 180) * 100 + Math.sin(jitterAngle) * jitterRadius;
    return { x: Math.max(4, Math.min(96, x)), y: Math.max(8, Math.min(92, y)) };
  };

  // Notifications Center
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(() => {
    try {
      const savedUser = JSON.parse(localStorage.getItem("voya_current_user") || "null");
      const key = `voya_notifications_${(savedUser?.email || "guest").trim().toLowerCase()}`;
      const raw = localStorage.getItem(key);
      return raw
        ? JSON.parse(raw)
        : [
            {
              id: "welcome-1",
              title: "Ласкаво просимо до VOYA!",
              text: "Використовуйте промокод VOYA10 для знижки 10% на першу подорож.",
              time: "Щойно",
              read: false
            }
          ];
    } catch {
      return [];
    }
  });

  const addNotification = (title, text) => {
    const item = {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title,
      text,
      time: new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' }),
      read: false
    };
    setNotifications((prev) => {
      const next = [item, ...prev].slice(0, 20);
      try {
        localStorage.setItem(`voya_notifications_${user?.email || "guest"}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => {
      const next = prev.map((n) => ({ ...n, read: true }));
      try {
        localStorage.setItem(`voya_notifications_${user?.email || "guest"}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  // Auth & Current User State
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('voya_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '+380 ',
    avatarUrl: '',
    referralCode: ''
  });
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Persistent Saved Tours per user in localStorage
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const savedUser = localStorage.getItem('voya_current_user');
      const parsedUser = savedUser ? JSON.parse(savedUser) : null;
      return loadSavedIdsForUser(parsedUser);
    } catch {
      return [];
    }
  });

  // User Ratings & Text Reviews
  const [userRatings, setUserRatings] = useState(() => {
    try {
      const raw = localStorage.getItem('voya_user_ratings');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [tourReviews, setTourReviews] = useState(() => {
    try {
      const raw = localStorage.getItem('voya_tour_reviews');
      return raw ? JSON.parse(raw) : INITIAL_TEXT_REVIEWS;
    } catch {
      return INITIAL_TEXT_REVIEWS;
    }
  });
  const [newReviewText, setNewReviewText] = useState('');

  // Admin Internal Notes & Overrides per Booking ID
  const [bookingMetaMap, setBookingMetaMap] = useState(() => {
    try {
      const raw = localStorage.getItem('voya_admin_booking_meta');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [bookings, setBookings] = useState([]);
  const [allBookingsAdmin, setAllBookingsAdmin] = useState([]);
  const [adminTab, setAdminTab] = useState('tours');
  const [bookingFilterStatus, setBookingFilterStatus] = useState('Всі');
  const [adminBookingSearch, setAdminBookingSearch] = useState('');
  const [editingBookingModal, setEditingBookingModal] = useState(null);
  const [adminBookingEditForm, setAdminBookingEditForm] = useState({
    status: 'Підтверджено',
    startDate: '',
    guests: 1,
    adminNote: ''
  });

  const [profileTab, setProfileTab] = useState('bookings');
  const [userBookingFilter, setUserBookingFilter] = useState('Всі');
  const [userBookingSearch, setUserBookingSearch] = useState('');
  const [profileError, setProfileError] = useState('');

  // Admin Tour Editor Modal
  const [tourEditorOpen, setTourEditorOpen] = useState(false);
  const [editingTourId, setEditingTourId] = useState(null);
  const [tourForm, setTourForm] = useState({
    title: '',
    country: '',
    category: 'Відпочинок',
    transport: 'Авіапереліт',
    meals: 'Сніданки (BB)',
    durationDays: 7,
    price: 1200,
    rating: 4.9,
    imageUrl: '',
    description: ''
  });

  // Tour Details Modal & Booking Form
  const [selectedTour, setSelectedTour] = useState(null);
  const [modalContentTab, setModalContentTab] = useState('overview');
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    startDate: '2026-07-12',
    guests: 1,
    insurance: true,
    useMiles: false
  });
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  useEffect(() => {
    try {
      localStorage.setItem('voya_currency', currency);
    } catch {}
  }, [currency]);

  // Автоматичне підхоплення реферального коду з URL (?ref=VOYA-...) при скануванні QR
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref');
      if (ref) {
        localStorage.removeItem('voya_current_user');
        setUser(null);
        setAuthMode('register');
        setAuthForm((prev) => ({ ...prev, referralCode: ref.trim().toUpperCase() }));
        setAuthModalOpen(true);
      }
    } catch {}
  }, []);

  const currentLoyalty = useMemo(
    () => resolveLoyaltyTier(user?.bonusMiles || 0),
    [user?.bonusMiles]
  );

  const nextLoyalty = useMemo(() => {
    const idx = LOYALTY_TIERS.findIndex((t) => t.name === currentLoyalty.name);
    return idx >= 0 && idx < LOYALTY_TIERS.length - 1 ? LOYALTY_TIERS[idx + 1] : null;
  }, [currentLoyalty]);

  const applyBookingMeta = (list) => {
    return list.map((b) => {
      const meta = bookingMetaMap[b.id];
      return meta ? { ...b, ...meta } : b;
    });
  };

  const fetchToursFromBackend = () => {
    fetch(`${API_URL}/tours?t=${Date.now()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          let overrides = {};
          try {
            overrides = JSON.parse(localStorage.getItem("voya_tour_overrides") || "{}");
          } catch {}
          const enriched = data.map((rawItem) => {
            const ov = overrides[rawItem.id];
            const item = ov && Date.now() - (ov.updatedAt || 0) < 10 * 60 * 1000 ? { ...rawItem, ...ov } : rawItem;
            const localMatch = INITIAL_TOURS.find((t) => t.id === item.id);
            return {
              ...localMatch,
              ...item,
              departures: localMatch?.departures || getTourDepartures(item),
              gallery: localMatch?.gallery || [item.imageUrl],
              highlights: localMatch?.highlights || ['Трансфер включено', 'Підтримка 24/7'],
              itinerary: localMatch?.itinerary || getTourItinerary(item),
              mapCoords: localMatch?.mapCoords || { x: 52, y: 40 },
              region: getTourRegion(localMatch || item),
              reviewsCount: localMatch?.reviewsCount || 84
            };
          });

          try {
            const userEmail = (user?.email || "guest").trim().toLowerCase();
            const priceStorageKey = `voya_tour_prices_${userEmail}`;
            const prevPricesRaw = localStorage.getItem(priceStorageKey);
            const prevPrices = prevPricesRaw ? JSON.parse(prevPricesRaw) : {};

            const watchedRaw = localStorage.getItem(`voya_watched_tours_${userEmail}`);
            const watchedIds = watchedRaw ? JSON.parse(watchedRaw) : [];
            const wpRaw = localStorage.getItem(`voya_watched_prices_${userEmail}`);
            const watchedPrices = wpRaw ? JSON.parse(wpRaw) : {};
            const savedList = loadSavedIdsForUser(user);
            const trackedIds = Array.from(new Set([...watchedIds, ...savedList]));

            if (userEmail !== 'admin@voya.travel') {
              enriched.forEach((tour) => {
                const newPrice = Number(tour.price);
                const baselinePrice = Number(
                  prevPrices[tour.id] || watchedPrices[tour.id] || 0
                );
                const isTracked = trackedIds.includes(tour.id);

                if (baselinePrice > 0 && newPrice < baselinePrice && isTracked) {
                  const diff = baselinePrice - newPrice;
                  addNotification(
                    `Зниження ціни на тур! (-$${diff})`,
                    `Маршрут «${tour.title}» подешевшав з $${baselinePrice} до $${newPrice}!`
                  );
                  showToast(`Знижка на відстежуваний тур «${tour.title}»: нова ціна $${newPrice}!`);
                  if (watchedPrices[tour.id]) {
                    watchedPrices[tour.id] = newPrice;
                    localStorage.setItem(`voya_watched_prices_${userEmail}`, JSON.stringify(watchedPrices));
                  }
                }
              });
            }

            const nextPrices = {};
            enriched.forEach((t) => {
              nextPrices[t.id] = Number(t.price);
            });
            localStorage.setItem(priceStorageKey, JSON.stringify(nextPrices));
          } catch {}

          // Залізна дедуплікація: якщо сервер повернув дублікат по title або id — залишаємо актуальний один
          const uniqueByTitle = new Map();
          for (const t of enriched) {
            const normTitle = (t.title || "").trim().toLowerCase();
            if (!uniqueByTitle.has(normTitle)) {
              uniqueByTitle.set(normTitle, t);
            } else {
              const prev = uniqueByTitle.get(normTitle);
              // Залишаємо актуальніший запис (оновлений/останній) і тихо чистимо дублікат на бекенді
              const keep = Number(t.id) > Number(prev.id) ? t : prev;
              const drop = Number(t.id) > Number(prev.id) ? prev : t;
              uniqueByTitle.set(normTitle, keep);
              if (Number(drop.id) > 30) {
                fetch(`${API_URL}/tours/${drop.id}`, { method: "DELETE" }).catch(() => {});
              }
            }
          }
          const dedupedTours = Array.from(uniqueByTitle.values());
          setTours(dedupedTours);
          setSelectedTour((prev) => (prev ? dedupedTours.find((t) => Number(t.id) === Number(prev.id)) || prev : prev));
          setBackendConnected(true);
        }
      })
      .catch(() => setBackendConnected(false));
  };

  useEffect(() => {
    let es;
    let firstEvent = true;
    let timer = null;
    try {
      es = new EventSource("https://voya-travel-feadf-default-rtdb.firebaseio.com/tours.json");
      const onTourChange = () => {
        if (firstEvent) {
          firstEvent = false;
          return;
        }
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          fetchToursFromBackend();
        }, 250);
      };
      es.addEventListener("put", onTourChange);
      es.addEventListener("patch", onTourChange);
    } catch {}
    return () => {
      if (timer) clearTimeout(timer);
      if (es) es.close();
    };
  }, []);

  const fetchAllAdminBookings = () => {
    fetch(`${API_URL}/bookings`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setAllBookingsAdmin(applyBookingMeta(data));
      })
      .catch(() => {});
  };

  useEffect(() => {
    fetchToursFromBackend();
    const userKey = (user?.email || "guest").trim().toLowerCase();
    setSavedIds(loadSavedIdsForUser(user));
    try {
      const wRaw = localStorage.getItem(`voya_watched_tours_${userKey}`);
      setWatchedTourIds(wRaw ? JSON.parse(wRaw) : []);
      const nRaw = localStorage.getItem(`voya_notifications_${userKey}`);
      setNotifications(
        nRaw
          ? JSON.parse(nRaw)
          : [
              {
                id: "welcome-1",
                title: "Ласкаво просимо до VOYA!",
                text: "Використовуйте промокод VOYA10 для знижки 10% на першу подорож.",
                time: "Щойно",
                read: false
              }
            ]
      );
    } catch {}
    fetchToursFromBackend();
    const onSyncTours = () => fetchToursFromBackend();
    window.addEventListener("focus", onSyncTours);
    window.addEventListener("storage", onSyncTours);
    return () => {
      window.removeEventListener("focus", onSyncTours);
      window.removeEventListener("storage", onSyncTours);
    };
  }, [user?.email]);

  useEffect(() => {
    if (!user) {
      setBookings([]);
      setAllBookingsAdmin([]);
      localStorage.removeItem('voya_current_user');
      return;
    }
    localStorage.setItem('voya_current_user', JSON.stringify(user));

    // Перевірка накопичених реферальних миль власника QR-коду на сервері
    const myPrefix = (user.email || '')
      .split('@')[0]
      .replace(/[^a-zA-Z0-9]/g, '')
      .toLowerCase()
      .slice(0, 6);

    if (myPrefix) {
      fetch(`${API_URL}/referrals?prefix=${encodeURIComponent(myPrefix)}`)
        .then((r) => (r.ok ? r.json() : { bonus: 0 }))
        .then((res) => {
          if (res.bonus > 0) {
            const nextMiles = (Number(user.bonusMiles) || 0) + res.bonus;
            const rewardedUser = {
              ...user,
              bonusMiles: nextMiles,
              tier: resolveLoyaltyTier(nextMiles).name
            };
            setUser(rewardedUser);
            fetch(`${API_URL}/users/update`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(rewardedUser)
            }).catch(() => {});
            showToast(`Нараховано +${res.bonus} миль за запрошення друга!`);
          }
        })
        .catch(() => {});
    }

    fetch(`${API_URL}/bookings?email=${encodeURIComponent(user.email)}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const mapped = applyBookingMeta(data).map((b) => {
            const tour = tours.find((t) => t.id === b.tourId);
            return { ...b, imageUrl: tour?.imageUrl || INITIAL_TOURS[0].imageUrl };
          });
          setBookings(mapped);
        }
      })
      .catch(() => {});

    fetchAllAdminBookings();
  }, [user, tours, bookingMetaMap]);

  // Real-time синхронізація всіх бронювань та залишку місць (солдаутів)
  useEffect(() => {
    fetchAllAdminBookings();
    let es;
    let firstEvent = true;
    let timer = null;
    try {
      es = new EventSource("https://voya-travel-feadf-default-rtdb.firebaseio.com/bookings.json");
      const onBookingChange = () => {
        if (firstEvent) {
          firstEvent = false;
          return;
        }
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          fetchAllAdminBookings();
        }, 250);
      };
      es.addEventListener("put", onBookingChange);
      es.addEventListener("patch", onBookingChange);
    } catch {}
    return () => {
      if (timer) clearTimeout(timer);
      if (es) es.close();
    };
  }, []);

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setAuthError('');
    setAuthForm((prev) => ({
      name: '',
      email: '',
      password: '',
      phone: '+380 ',
      avatarUrl: '',
      referralCode: mode === 'register' ? prev.referralCode : ''
    }));
    setAuthModalOpen(true);
  };

  const handleAuthFileUpload = (e, target = 'auth') => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      showToast('Оберіть зображення до 1 МБ або вставте посилання URL');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      if (target === 'auth') {
        setAuthForm((prev) => ({ ...prev, avatarUrl: dataUrl }));
      } else if (user) {
        setUser({ ...user, avatarUrl: dataUrl });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');

    const emailErr = validateEmail(authForm.email);
    if (emailErr) {
      setAuthError(emailErr);
      return;
    }

    if (authMode === 'register') {
      if (authForm.name.trim().length < 2) {
        setAuthError('Введіть ваше імʼя та прізвище (мінімум 2 символи)');
        return;
      }
      const phoneErr = validatePhone(authForm.phone);
      if (phoneErr) {
        setAuthError(phoneErr);
        return;
      }
      if (authForm.password.length < 6) {
        setAuthError('Пароль має містити щонайменше 6 символів');
        return;
      }
    }

    setAuthLoading(true);
    const endpoint = authMode === 'register' ? '/auth/register' : '/auth/login';

    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authForm)
      });
      const data = await res.json();

      if (!res.ok) {
        setAuthError(data.error || 'Помилка авторизації');
        setAuthLoading(false);
        return;
      }

      const hasReferral =
        authMode === 'register' && authForm.referralCode.trim().toUpperCase().startsWith('VOYA-');
      // Беремо баланс напряму з відповіді сервера без подвійного клієнтського додавання
      const finalMiles = Number(data.bonusMiles) || (hasReferral ? 1000 : 500);
      const tierInfo = resolveLoyaltyTier(finalMiles);
      const finalUser = { ...data, bonusMiles: finalMiles, tier: tierInfo.name };

      setUser(finalUser);
      setBackendConnected(true);
      setAuthModalOpen(false);
      if (data.role === 'admin' || data.email === 'admin@voya.travel') {
        setActivePage('admin');
        showToast('Вхід виконано як Адміністратор VOYA');
      } else {
        setActivePage('profile');
        if (authMode === 'register') {
          addNotification(
            'Вітаємо у VOYA Club!',
            hasReferral
              ? 'Вам нараховано 1000 миль (500 вітальних + 500 за реферальним кодом)!'
              : 'Вам нараховано 500 вітальних миль за реєстрацію.'
          );
        }
        showToast(
          authMode === 'register'
            ? hasReferral
              ? `Акаунт створено! Нараховано +1000 миль (500 вітальних + 500 бонус)!`
              : `Акаунт створено та збережено! Вітаємо, ${data.name}!`
            : `З поверненням, ${data.name}!`
        );
      }
    } catch {
      setAuthError('Не вдалося зʼєднатися з сервером. Спробуйте ще раз.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedTour(null);
    if (activePage === 'profile' || activePage === 'admin') {
      setActivePage('home');
    }
    showToast('Ви вийшли з акаунту');
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!user) return;
    setProfileError('');

    if (user.name.trim().length < 2) {
      setProfileError('Імʼя має містити щонайменше 2 символи');
      return;
    }
    const phoneErr = validatePhone(user.phone);
    if (phoneErr) {
      setProfileError(phoneErr);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/users/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
      });
      const data = await res.json();
      if (!res.ok) {
        setProfileError(data.error || 'Помилка оновлення профілю');
        return;
      }
      setUser(data);
      showToast('Профіль та фото збережено!');
    } catch {
      showToast('Профіль оновлено локально');
    }
  };

  // --- ADMIN CRUD & DUPLICATE TOUR HANDLERS ---
  const openCreateTourModal = () => {
    setEditingTourId(null);
    setTourForm({
      title: '',
      country: '',
      category: 'Відпочинок',
      transport: 'Авіапереліт',
      meals: 'Сніданки (BB)',
      durationDays: 7,
      price: 1290,
      rating: 4.9,
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      description: ''
    });
    setTourEditorOpen(true);
  };

  const openEditTourModal = (tour) => {
    setEditingTourId(tour.id);
    setTourForm({
      title: tour.title,
      country: tour.country,
      category: tour.category,
      transport: tour.transport,
      meals: tour.meals,
      durationDays: tour.durationDays,
      price: tour.price,
      rating: tour.rating,
      imageUrl: tour.imageUrl,
      description: tour.description
    });
    setTourEditorOpen(true);
  };

  const handleDuplicateTourAdmin = async (tour) => {
    const payload = {
      id: 0,
      title: `${tour.title} (Копія)`,
      country: tour.country,
      category: tour.category,
      transport: tour.transport,
      meals: tour.meals,
      durationDays: Number(tour.durationDays),
      price: Number(tour.price),
      rating: Number(tour.rating || 4.9),
      imageUrl: tour.imageUrl,
      description: tour.description
    };

    try {
      const res = await fetch(`${API_URL}/tours`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const savedTour = await res.json();
        const enrichedTour = {
          ...savedTour,
          departures: getTourDepartures(savedTour),
          gallery: tour.gallery || [savedTour.imageUrl],
          highlights: tour.highlights || ['Трансфер включено', 'Підтримка VOYA 24/7'],
          itinerary: tour.itinerary || getTourItinerary(savedTour),
          mapCoords: tour.mapCoords || { x: 54, y: 38 },
          region: tour.region || 'Європа',
          reviewsCount: 1
        };
        setTours((prev) => {
          const targetId = editingTourId ? Number(editingTourId) : Number(enrichedTour.id);
          const idx = prev.findIndex(
            (t) =>
              Number(t.id) === targetId ||
              (editingTourId && (t.title || "").trim().toLowerCase() === (enrichedTour.title || "").trim().toLowerCase())
          );
          if (idx !== -1) {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], ...enrichedTour, id: copy[idx].id };
            return copy;
          }
          return [...prev, enrichedTour];
        });
        showToast(`Створено копію туру «${savedTour.title}»`);
      }
    } catch {
      showToast('Не вдалося дублювати тур');
    }
  };

  const handleSaveTourAdmin = async (e) => {
    e.preventDefault();
    const oldTour = editingTourId ? tours.find((t) => t.id === editingTourId) : null;
    const newPrice = Number(tourForm.price);

    const payload = {
      id: editingTourId || 0,
      title: tourForm.title,
      country: tourForm.country,
      category: tourForm.category,
      transport: tourForm.transport,
      meals: tourForm.meals,
      durationDays: Number(tourForm.durationDays),
      price: newPrice,
      rating: Number(tourForm.rating),
      imageUrl: tourForm.imageUrl,
      description: tourForm.description
    };

    const applySavedTourLocally = (savedTour) => {
      const targetTourId = editingTourId ? Number(editingTourId) : Number(savedTour.id ?? Date.now());
      const enrichedTour = {
        ...oldTour,
        ...savedTour,
        id: targetTourId,
        price: Number(savedTour.price ?? newPrice),
        departures: oldTour?.departures || getTourDepartures(savedTour),
        gallery: oldTour?.gallery || [savedTour.imageUrl],
        highlights: oldTour?.highlights || ["Трансфер включено", "Підтримка VOYA 24/7"],
        itinerary: oldTour?.itinerary || getTourItinerary(savedTour),
        mapCoords: oldTour?.mapCoords || { x: 54, y: 38 },
        region: oldTour?.region || "Європа",
        reviewsCount: oldTour?.reviewsCount || 12
      };

      setTours((prev) => {
        const exists = prev.some((t) => Number(t.id) === Number(targetTourId));
        return exists
          ? prev.map((t) => (Number(t.id) === Number(targetTourId) ? enrichedTour : t))
          : [...prev, enrichedTour];
      });

      // Зберігаємо локальний оверрайд ціни, щоб навіть при затримці бекенду ціна не відкотилась
      try {
        const ovRaw = localStorage.getItem("voya_tour_overrides");
        const ov = ovRaw ? JSON.parse(ovRaw) : {};
        ov[enrichedTour.id] = {
          ...savedTour,
          price: Number(savedTour.price ?? newPrice),
          updatedAt: Date.now()
        };
        localStorage.setItem("voya_tour_overrides", JSON.stringify(ov));
      } catch {}

      // Якщо ціну знижено — сповіщаємо всіх користувачів, які стежать за цим туром у localStorage
      if (oldTour && Number(enrichedTour.price) < Number(oldTour.price)) {
        const diff = Number(oldTour.price) - Number(enrichedTour.price);
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith("voya_watched_tours_")) {
              const targetEmail = k.replace("voya_watched_tours_", "").trim().toLowerCase();
              if (!targetEmail || targetEmail === "admin@voya.travel") continue;
              const watchedList = JSON.parse(localStorage.getItem(k) || "[]");
              if (watchedList.includes(enrichedTour.id)) {
                const notifKey = `voya_notifications_${targetEmail}`;
                const existingNotifs = JSON.parse(localStorage.getItem(notifKey) || "[]");
                existingNotifs.unshift({
                  id: `price-${enrichedTour.id}-${Date.now()}`,
                  title: `Зниження ціни на тур! (-${diff})`,
                  text: `Маршрут «${enrichedTour.title}» подешевшав з ${oldTour.price} до ${enrichedTour.price}!`,
                  time: "Щойно",
                  read: false
                });
                localStorage.setItem(notifKey, JSON.stringify(existingNotifs.slice(0, 30)));
              }
            }
          }
        } catch {}
      }

      setTourEditorOpen(false);
      showToast(
        editingTourId
          ? `Тур «${enrichedTour.title}» оновлено (ціна: ${enrichedTour.price})!`
          : `Новий тур «${enrichedTour.title}» додано!`
      );
    };

    try {
      const res = await fetch(`${API_URL}/tours`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const savedTour = await res.json();
        applySavedTourLocally(savedTour);
      } else {
        // Fallback: зберігаємо зміни локально, якщо бекенд повернув помилку статусу
        applySavedTourLocally({
          ...payload,
          id: editingTourId || Date.now()
        });
      }
    } catch {
      // Fallback: зберігаємо зміни локально, якщо бекенд тимчасово недоступний
      applySavedTourLocally({
        ...payload,
        id: editingTourId || Date.now()
      });
    }
  };

  const handleDeleteTourAdmin = async (tour) => {
    try {
      const res = await fetch(`${API_URL}/tours/${tour.id}`, { method: 'DELETE' });
      if (res.ok) {
        setTours((prev) => prev.filter((t) => t.id !== tour.id));
        showToast(`Тур «${tour.title}» видалено`);
      }
    } catch {
      showToast('Не вдалося видалити тур');
    }
  };

  // --- ADMIN EDIT BOOKING STATUS / DATE / INTERNAL NOTES ---
  const openEditBookingAdmin = (booking) => {
    setEditingBookingModal(booking);
    setAdminBookingEditForm({
      status: booking.status || 'Підтверджено',
      startDate: booking.startDate || '',
      guests: Number(booking.guests) || 1,
      adminNote: booking.adminNote || ''
    });
  };

  const handleSaveBookingAdmin = (e) => {
    e.preventDefault();
    if (!editingBookingModal) return;
    const id = editingBookingModal.id;

    if (
      adminBookingEditForm.status === 'Скасовано' &&
      editingBookingModal.status !== 'Скасовано'
    ) {
      handleCancelBooking(id);
    }

    const updatedFields = {
      status: adminBookingEditForm.status,
      startDate: adminBookingEditForm.startDate,
      guests: Number(adminBookingEditForm.guests),
      adminNote: adminBookingEditForm.adminNote.trim()
    };

    const nextMeta = {
      ...bookingMetaMap,
      [id]: updatedFields
    };
    setBookingMetaMap(nextMeta);
    try {
      localStorage.setItem('voya_admin_booking_meta', JSON.stringify(nextMeta));
    } catch {}

    setAllBookingsAdmin((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updatedFields } : b))
    );
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updatedFields } : b))
    );

    setEditingBookingModal(null);
    showToast(`Замовлення ${id} оновлено`);
  };

  const toggleSaveTour = (e, id) => {
    e?.stopPropagation();
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const updated = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(getSavedStorageKey(user), JSON.stringify(updated));
      } catch {}
      showToast(exists ? 'Тур видалено зі збережених' : 'Тур додано до збережених');
      return updated;
    });
  };

  const toggleWatchTour = (arg1, arg2) => {
    const e = arg1?.stopPropagation ? arg1 : arg2?.stopPropagation ? arg2 : null;
    e?.stopPropagation?.();

    const candidate = arg1?.stopPropagation ? arg2 : arg1;
    const resolvedTour =
      typeof candidate === "object" && candidate !== null
        ? candidate
        : tours.find((t) => Number(t.id) === Number(candidate)) ||
          (Number(candidate) ? { id: Number(candidate), title: "Тур", price: 0 } : null);

    if (!resolvedTour?.id) return;
    const targetId = Number(resolvedTour.id);

    const userKey = (user?.email || "guest").trim().toLowerCase();
    const watchStorageKey = `voya_watched_tours_${userKey}`;
    const priceWatchStorageKey = `voya_watched_prices_${userKey}`;

    setWatchedTourIds((prev) => {
      const normalizedPrev = prev.map(Number);
      const exists = normalizedPrev.includes(targetId);
      const next = exists
        ? normalizedPrev.filter((id) => id !== targetId)
        : [...normalizedPrev, targetId];
      try {
        localStorage.setItem(watchStorageKey, JSON.stringify(next));
        const wpRaw = localStorage.getItem(priceWatchStorageKey);
        const wp = wpRaw ? JSON.parse(wpRaw) : {};
        if (!exists) {
          wp[targetId] = Number(resolvedTour.price || 0);
        } else {
          delete wp[targetId];
        }
        localStorage.setItem(priceWatchStorageKey, JSON.stringify(wp));
      } catch {}
      showToast(
        exists
          ? `Сповіщення для туру «${resolvedTour.title}» вимкнено`
          : `Ви стежите за ціною туру «${resolvedTour.title}»`
      );
      return next;
    });
  };
  const toggleCompareTour = (e, id) => {
    e?.stopPropagation();
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        showToast('Можна порівнювати максимум 3 тури одночасно');
        return prev;
      }
      showToast('Тур додано до порівняння');
      return [...prev, id];
    });
  };

  // --- TOUR RATING & TEXT REVIEW HANDLER ---
  const handleRateTour = (tourId, stars) => {
    const previousRating = userRatings[tourId];

    setTours((prev) =>
      prev.map((t) => {
        if (t.id !== tourId) return t;
        const count = t.reviewsCount || 1;
        if (previousRating) {
          const updatedRating = Number(
            ((t.rating * count - previousRating + stars) / count).toFixed(1)
          );
          return { ...t, rating: updatedRating };
        }
        const newCount = count + 1;
        const newRating = Number(((t.rating * count + stars) / newCount).toFixed(1));
        return { ...t, rating: newRating, reviewsCount: newCount };
      })
    );

    setSelectedTour((prev) => {
      if (!prev || prev.id !== tourId) return prev;
      const count = prev.reviewsCount || 1;
      if (previousRating) {
        const updatedRating = Number(
          ((prev.rating * count - previousRating + stars) / count).toFixed(1)
        );
        return { ...prev, rating: updatedRating };
      }
      const newCount = count + 1;
      const newRating = Number(((prev.rating * count + stars) / newCount).toFixed(1));
      return { ...prev, rating: newRating, reviewsCount: newCount };
    });

    const nextRatings = { ...userRatings, [tourId]: stars };
    setUserRatings(nextRatings);
    try {
      localStorage.setItem('voya_user_ratings', JSON.stringify(nextRatings));
    } catch {}

    showToast(`Дякуємо! Вашу оцінку ${stars} ★ враховано`);
  };

  useEffect(() => {
    const mergeAllReviews = (data) => {
      if (!data || typeof data !== "object") return;
      setTourReviews((prev) => {
        const merged = { ...INITIAL_TEXT_REVIEWS, ...prev };
        Object.entries(data).forEach(([key, revMap]) => {
          const tid = key.replace(/^tour_/, "");
          if (!revMap || typeof revMap !== "object") return;
          const remoteList = Object.values(revMap)
            .filter((x) => x && x.text)
            .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          const existing = merged[tid] || [];
          const byId = new Map();
          [...remoteList, ...existing].forEach((item) => {
            if (item?.id && !byId.has(item.id)) byId.set(item.id, item);
          });
          merged[tid] = Array.from(byId.values());
        });
        try {
          localStorage.setItem("voya_tour_reviews", JSON.stringify(merged));
        } catch {}
        return merged;
      });
    };

    const mergeSingleReview = (tid, revId, revObj) => {
      setTourReviews((prev) => {
        const current = prev[tid] || [];
        let nextList;
        if (!revObj || !revObj.text) {
          nextList = current.filter((item) => item?.id !== revId);
        } else {
          const filtered = current.filter((item) => item?.id !== revObj.id && item?.id !== revId);
          nextList = [revObj, ...filtered].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        }
        const next = { ...prev, [tid]: nextList };
        try {
          localStorage.setItem("voya_tour_reviews", JSON.stringify(next));
        } catch {}
        return next;
      });
    };

    const fetchReviewsOnce = () => {
      fetch(`${API_URL}/reviews?t=${Date.now()}`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => mergeAllReviews(data))
        .catch(() => {});
    };

    fetchReviewsOnce();

    // Real-time стрім прямо з Firebase RTDB
    let es;
    try {
      es = new EventSource("https://voya-travel-feadf-default-rtdb.firebaseio.com/reviews.json");
      const handleStreamEvent = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (!payload || typeof payload.path !== "string") return;
          const { path, data } = payload;
          if (path === "/") {
            mergeAllReviews(data);
          } else {
            const singleMatch = path.match(/^\/tour_(\d+)\/([^/]+)$/);
            if (singleMatch) {
              mergeSingleReview(singleMatch[1], singleMatch[2], data);
              return;
            }
            const tourMatch = path.match(/^\/tour_(\d+)$/);
            if (tourMatch && data && typeof data === "object") {
              mergeAllReviews({ [`tour_${tourMatch[1]}`]: data });
            }
          }
        } catch {}
      };
      es.addEventListener("put", handleStreamEvent);
      es.addEventListener("patch", handleStreamEvent);
    } catch {}

    const onFocus = () => fetchReviewsOnce();
    window.addEventListener("focus", onFocus);

    return () => {
      if (es) es.close();
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  const handleAddTextReview = async (e) => {
    e.preventDefault();
    if (!selectedTour || !newReviewText.trim()) return;
    const stars = userRatings[selectedTour.id] || 5;
    const reviewObj = {
      id: `rev-${Date.now()}`,
      tourId: Number(selectedTour.id),
      author: user?.name || 'Мандрівник VOYA',
      rating: stars,
      date: new Date().toLocaleDateString('uk-UA'),
      createdAt: Date.now(),
      text: newReviewText.trim()
    };

    setTourReviews((prev) => {
      const list = prev[selectedTour.id] || [];
      const next = { ...prev, [selectedTour.id]: [reviewObj, ...list] };
      try {
        localStorage.setItem('voya_tour_reviews', JSON.stringify(next));
      } catch {}
      return next;
    });

    if (!userRatings[selectedTour.id]) {
      handleRateTour(selectedTour.id, 5);
    }
    setNewReviewText('');

    try {
      const res = await fetch(`${API_URL}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reviewObj)
      });
      if (!res.ok) throw new Error('Failed to save review');
      showToast('Ваш відгук збережено та опубліковано!');
    } catch {
      showToast('Відгук додано локально (помилка синхронізації з сервером)');
    }
  };

  const openTourModal = (tour) => {
    const departures = getTourDepartures(tour);
    setSelectedTour(tour);
    setModalContentTab('overview');
    setActiveGalleryIdx(0);
    setPromoInput('');
    setAppliedPromo(null);
    setNewReviewText('');
    setBookingForm({
      startDate: departures[0].date,
      guests: 1,
      insurance: true,
      useMiles: false
    });
  };

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    const promo = PROMO_CODES[code];
    if (!promo) {
      showToast('Невірний промокод. Спробуйте VOYA10 або SUMMER2026');
      return;
    }
    setAppliedPromo({ code, ...promo });
    showToast(`Промокод ${code} активовано!`);
  };

  const selectedDepartureInfo = useMemo(() => {
    if (!selectedTour) return { departures: [], availableSeats: 0, totalSeats: 0 };
    const departures = getTourDepartures(selectedTour);
    const currentDep =
      departures.find((d) => d.date === bookingForm.startDate) || departures[0];

    const uniqueBookings = Array.from(
      new Map(
        [...allBookingsAdmin, ...bookings].map((item) => [item.id, item])
      ).values()
    );

    const occupied = uniqueBookings
      .filter(
        (b) =>
          b.tourId === selectedTour.id &&
          b.startDate === currentDep.date &&
          b.status !== 'Скасовано'
      )
      .reduce((sum, b) => sum + (Number(b.guests) || 0), 0);

    const availableSeats = Math.max(0, currentDep.totalSeats - occupied);
    return {
      departures,
      availableSeats,
      totalSeats: currentDep.totalSeats
    };
  }, [selectedTour, bookingForm.startDate, allBookingsAdmin, bookings]);

  const bookingPricing = useMemo(() => {
    if (!selectedTour) {
      return { subtotal: 0, promoDiscount: 0, discount: 0, milesUsed: 0, total: 0, earnedMiles: 0 };
    }
    const base = selectedTour.price * bookingForm.guests;
    const ins = bookingForm.insurance ? 45 * bookingForm.guests : 0;
    const subtotal = base + ins;

    let promoDiscount = 0;
    if (appliedPromo) {
      promoDiscount =
        appliedPromo.type === 'percent'
          ? Math.round((subtotal * appliedPromo.value) / 100)
          : Math.min(subtotal, appliedPromo.value);
    }

    const afterPromo = Math.max(0, subtotal - promoDiscount);
    const availableDollars = Math.floor((user?.bonusMiles || 0) * 0.1);
    const maxAllowedDiscount = Math.floor(afterPromo * 0.3);
    const discount =
      bookingForm.useMiles && user
        ? Math.min(availableDollars, maxAllowedDiscount)
        : 0;
    const milesUsed = discount * 10;
    const total = Math.max(0, afterPromo - discount);
    const earnedMiles = Math.round(total * (currentLoyalty.cashbackPercent / 100));

    return { subtotal, promoDiscount, discount, milesUsed, total, earnedMiles };
  }, [selectedTour, bookingForm, appliedPromo, user, currentLoyalty]);

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!selectedTour) return;

    if (!user) {
      setSelectedTour(null);
      openAuthModal('login');
      showToast('Увійдіть або створіть акаунт, щоб забронювати тур');
      return;
    }

    if (selectedDepartureInfo.availableSeats < bookingForm.guests) {
      showToast('На обрану дату недостатньо вільних місць');
      return;
    }

    const newBooking = {
      id: `VY-${Math.floor(1000 + Math.random() * 9000)}`,
      tourId: selectedTour.id,
      tourTitle: selectedTour.title,
      country: selectedTour.country,
      customerName: user.name,
      customerEmail: user.email,
      startDate: bookingForm.startDate,
      guests: bookingForm.guests,
      insurance: bookingForm.insurance,
      totalPrice: bookingPricing.total,
      earnedMiles: bookingPricing.earnedMiles,
      milesUsed: bookingPricing.milesUsed,
      status: 'Підтверджено',
      imageUrl: selectedTour.imageUrl
    };

    try {
      const res = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBooking)
      });
      if (res.ok) {
        const saved = await res.json();
        newBooking.id = saved.id || newBooking.id;
      }
    } catch {}

    try {
      const milesMeta = JSON.parse(localStorage.getItem('voya_booking_miles') || '{}');
      milesMeta[newBooking.id] = {
        earnedMiles: bookingPricing.earnedMiles,
        milesUsed: bookingPricing.milesUsed
      };
      localStorage.setItem('voya_booking_miles', JSON.stringify(milesMeta));
    } catch {}

    const prevTierName = currentLoyalty.name;
    const updatedMiles = Math.max(
      0,
      (user.bonusMiles || 0) - bookingPricing.milesUsed + bookingPricing.earnedMiles
    );
    const updatedTierObj = resolveLoyaltyTier(updatedMiles);
    const updatedUser = { ...user, bonusMiles: updatedMiles, tier: updatedTierObj.name };

    setBookings((prev) => [newBooking, ...prev]);
    setAllBookingsAdmin((prev) => [newBooking, ...prev]);
    setUser(updatedUser);
    localStorage.setItem('voya_current_user', JSON.stringify(updatedUser));

    fetch(`${API_URL}/users/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedUser)
    }).catch(() => {});

    addNotification(
      `Бронювання ${newBooking.id} підтверджено`,
      `Тур «${newBooking.tourTitle}» на ${newBooking.startDate}. Нараховано +${bookingPricing.earnedMiles} миль.`
    );
    if (updatedTierObj.name !== prevTierName) {
      addNotification(
        `Новий статус: VOYA ${updatedTierObj.name}!`,
        `Вітаємо! Ваш кешбек милями зріс до ${updatedTierObj.cashbackPercent}%.`
      );
    }

    const remainingAfter = selectedDepartureInfo.availableSeats - bookingForm.guests;
    if (watchedTourIds.includes(selectedTour.id) && remainingAfter <= 2) {
      addNotification(
        `Залишилось мало місць!`,
        `На тур «${selectedTour.title}» (${bookingForm.startDate}) залишилось місць: ${remainingAfter}.`
      );
    }

    setSelectedTour(null);
    setActivePage('profile');
    setProfileTab('bookings');
    setUserBookingFilter('Всі');
    showToast(
      `Бронювання ${newBooking.id} збережено! Нараховано +${bookingPricing.earnedMiles} миль`
    );
  };

  const handleCancelBooking = async (id) => {
    const targetBooking =
      bookings.find((b) => b.id === id) ||
      allBookingsAdmin.find((b) => b.id === id);

    let cancelledList = [];
    try {
      cancelledList = JSON.parse(localStorage.getItem("voya_cancelled_bookings") || "[]");
    } catch {}

    if (!targetBooking || targetBooking.status === 'Скасовано' || cancelledList.includes(id)) {
      if (targetBooking && targetBooking.status !== 'Скасовано') {
        setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'Скасовано' } : b)));
        setAllBookingsAdmin((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'Скасовано' } : b)));
      }
      return;
    }

    const updatedCancelled = Array.from(new Set([...cancelledList, id]));
    try {
      localStorage.setItem("voya_cancelled_bookings", JSON.stringify(updatedCancelled));
      const meta = JSON.parse(localStorage.getItem("voya_admin_booking_meta") || "{}");
      meta[id] = { ...(meta[id] || {}), status: 'Скасовано' };
      localStorage.setItem("voya_admin_booking_meta", JSON.stringify(meta));
    } catch {}
    setBookingMetaMap((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || {}), status: 'Скасовано' }
    }));

    try {
      await fetch(`${API_URL}/bookings/${id}`, { method: 'DELETE' });
    } catch {}

    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'Скасовано' } : b))
    );
    setAllBookingsAdmin((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'Скасовано' } : b))
    );

    let storedMeta = null;
    try {
      const milesMeta = JSON.parse(localStorage.getItem('voya_booking_miles') || '{}');
      storedMeta = milesMeta[id] || null;
    } catch {}

    const earnedToDeduct =
      typeof targetBooking.earnedMiles === 'number'
        ? targetBooking.earnedMiles
        : typeof storedMeta?.earnedMiles === 'number'
        ? storedMeta.earnedMiles
        : Math.round((Number(targetBooking.totalPrice) || 0) * (currentLoyalty.cashbackPercent / 100));

    const usedToRefund =
      typeof targetBooking.milesUsed === 'number'
        ? targetBooking.milesUsed
        : typeof storedMeta?.milesUsed === 'number'
        ? storedMeta.milesUsed
        : 0;

    if (
      user &&
      (!targetBooking.customerEmail ||
        targetBooking.customerEmail.toLowerCase() === user.email.toLowerCase())
    ) {
      const nextMiles = Math.max(
        0,
        (Number(user.bonusMiles) || 0) - earnedToDeduct + usedToRefund
      );
      const nextTier = resolveLoyaltyTier(nextMiles).name;
      const updatedUser = {
        ...user,
        bonusMiles: nextMiles,
        tier: nextTier
      };

      setUser(updatedUser);
      localStorage.setItem('voya_current_user', JSON.stringify(updatedUser));

      fetch(`${API_URL}/users/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedUser)
      }).catch(() => {});

      const details = [];
      if (earnedToDeduct > 0) details.push(`списано ${earnedToDeduct} нарахованих миль`);
      if (usedToRefund > 0) details.push(`повернуто ${usedToRefund} використаних миль`);

      addNotification(
        `Бронювання ${id} скасовано`,
        details.length > 0 ? `Перерахунок бонусів: ${details.join(', ')}.` : 'Статус оновлено.'
      );

      showToast(
        details.length > 0
          ? `Бронювання ${id} скасовано (${details.join(', ')})`
          : `Бронювання ${id} скасовано`
      );
    } else {
      showToast(`Бронювання ${id} скасовано`);
    }
  };

  const filteredTours = useMemo(() => {
    return tours
      .filter((t) => selectedCategory === 'Всі' || t.category === selectedCategory)
      .filter((t) => selectedRegion === 'Всі' || t.region === selectedRegion)
      .filter((t) => t.price <= maxPrice)
      .filter(
        (t) =>
          !searchQuery.trim() ||
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.country.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return a.id - b.id;
      });
  }, [tours, selectedCategory, selectedRegion, maxPrice, searchQuery, sortBy]);

  const savedToursList = useMemo(
    () => tours.filter((t) => savedIds.includes(t.id)),
    [tours, savedIds]
  );

  const comparedToursList = useMemo(
    () => tours.filter((t) => compareIds.includes(t.id)),
    [tours, compareIds]
  );

  const filteredAdminBookings = useMemo(() => {
    return allBookingsAdmin
      .filter((b) =>
        bookingFilterStatus === 'Всі' ? true : b.status === bookingFilterStatus
      )
      .filter((b) => {
        if (!adminBookingSearch.trim()) return true;
        const q = adminBookingSearch.toLowerCase();
        return (
          b.id?.toLowerCase().includes(q) ||
          b.customerName?.toLowerCase().includes(q) ||
          b.customerEmail?.toLowerCase().includes(q) ||
          b.tourTitle?.toLowerCase().includes(q) ||
          b.country?.toLowerCase().includes(q)
        );
      });
  }, [allBookingsAdmin, bookingFilterStatus, adminBookingSearch]);

  const filteredUserBookings = useMemo(() => {
    return bookings
      .filter((b) =>
        userBookingFilter === 'Всі' ? true : b.status === userBookingFilter
      )
      .filter((b) => {
        if (!userBookingSearch.trim()) return true;
        const q = userBookingSearch.toLowerCase();
        return (
          b.id?.toLowerCase().includes(q) ||
          b.tourTitle?.toLowerCase().includes(q) ||
          b.country?.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (userBookingFilter === 'Всі' && a.status !== b.status) {
          return a.status !== 'Скасовано' ? -1 : 1;
        }
        return 0;
      });
  }, [bookings, userBookingFilter, userBookingSearch]);

  const userBookingCounts = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status !== 'Скасовано').length;
    const cancelled = bookings.filter((b) => b.status === 'Скасовано').length;
    return {
      all: bookings.length,
      confirmed,
      cancelled
    };
  }, [bookings]);

  const adminSeatAlerts = useMemo(() => {
    const alerts = [];
    tours.forEach((tour) => {
      const deps = getTourDepartures(tour);
      deps.forEach((dep) => {
        const booked = allBookingsAdmin
          .filter(
            (b) =>
              b.tourId === tour.id &&
              b.startDate === dep.date &&
              b.status !== 'Скасовано'
          )
          .reduce((sum, b) => sum + (Number(b.guests) || 0), 0);
        const left = Math.max(0, dep.totalSeats - booked);
        if (left <= 2) {
          alerts.push({
            tourId: tour.id,
            title: tour.title,
            date: dep.date,
            left,
            total: dep.totalSeats
          });
        }
      });
    });
    return alerts;
  }, [tours, allBookingsAdmin]);

  const adminAnalytics = useMemo(() => {
    const active = allBookingsAdmin.filter((b) => b.status !== 'Скасовано');
    const cancelled = allBookingsAdmin.filter((b) => b.status === 'Скасовано');
    const totalRevenue = active.reduce((sum, b) => sum + (Number(b.totalPrice) || 0), 0);
    const totalGuests = active.reduce((sum, b) => sum + (Number(b.guests) || 1), 0);
    const avgOrder = active.length > 0 ? Math.round(totalRevenue / active.length) : 0;

    const byTourMap = {};
    active.forEach((b) => {
      const key = b.tourTitle || `Тур #${b.tourId}`;
      if (!byTourMap[key]) {
        byTourMap[key] = { title: key, country: b.country, count: 0, guests: 0, revenue: 0 };
      }
      byTourMap[key].count += 1;
      byTourMap[key].guests += Number(b.guests) || 1;
      byTourMap[key].revenue += Number(b.totalPrice) || 0;
    });
    const topTours = Object.values(byTourMap).sort((a, b) => b.revenue - a.revenue);

    const byCountryMap = {};
    active.forEach((b) => {
      const key = b.country || 'Інше';
      if (!byCountryMap[key]) byCountryMap[key] = { country: key, count: 0, revenue: 0 };
      byCountryMap[key].count += 1;
      byCountryMap[key].revenue += Number(b.totalPrice) || 0;
    });
    const topCountries = Object.values(byCountryMap).sort((a, b) => b.revenue - a.revenue);

    const byCategoryMap = {};
    active.forEach((b) => {
      const matchedTour = tours.find((t) => t.id === b.tourId);
      const cat = matchedTour?.category || 'Інше';
      if (!byCategoryMap[cat]) byCategoryMap[cat] = { category: cat, count: 0, revenue: 0 };
      byCategoryMap[cat].count += 1;
      byCategoryMap[cat].revenue += Number(b.totalPrice) || 0;
    });
    const topCategories = Object.values(byCategoryMap).sort((a, b) => b.revenue - a.revenue);

    return {
      confirmedCount: active.length,
      cancelledCount: cancelled.length,
      totalRevenue,
      totalGuests,
      avgOrder,
      topTours,
      topCountries,
      topCategories
    };
  }, [allBookingsAdmin, tours]);

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const selectedMapTour = useMemo(
    () => tours.find((t) => t.id === selectedMapTourId) || tours[0],
    [tours, selectedMapTourId]
  );

  const isAdmin = user?.role === 'admin' || user?.email === 'admin@voya.travel';

  const referralShareLink = useMemo(() => {
    const code = getReferralCodeForUser(user);
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://voya-travel-app.vercel.app';
    return `${origin}/?ref=${code}`;
  }, [user]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Floating Compare Bar */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs font-bold">
            <Scale className="w-4 h-4 text-teal-400" />
            <span>Обрано для порівняння: {compareIds.length} / 3</span>
          </div>
          <button
            onClick={() => setCompareModalOpen(true)}
            className="px-3.5 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-black transition"
          >
            Порівняти
          </button>
          <button
            onClick={() => setCompareIds([])}
            className="text-xs text-slate-400 hover:text-white"
          >
            Очистити
          </button>
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => setActivePage('home')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-teal-600/20 group-hover:scale-105 transition">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black tracking-tight text-slate-900 leading-none">
                VOYA
              </div>
              <div className="text-[11px] font-medium tracking-widest uppercase text-teal-600 mt-0.5">
                Travel beyond limits
              </div>
            </div>
          </button>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl">
            {[
              { id: 'home', label: 'Головна' },
              { id: 'catalog', label: 'Каталог турів' },
              { id: 'destinations', label: 'Напрямки світу' },
              { id: 'loyalty', label: 'VOYA Club' },
              ...(user ? [{ id: 'profile', label: 'Особистий кабінет' }] : []),
              ...(isAdmin ? [{ id: 'admin', label: 'Адмін-панель' }] : [])
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => setActivePage(nav.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-1.5 ${
                  activePage === nav.id
                    ? nav.id === 'admin'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white text-teal-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {nav.id === 'admin' && <Shield className="w-3.5 h-3.5 text-amber-400" />}
                {nav.id === 'loyalty' && <Crown className="w-3.5 h-3.5 text-amber-500" />}
                {nav.label}
              </button>
            ))}
          </nav>

          {/* Right User Actions */}
          <div className="flex items-center gap-2">
            {/* Currency Switcher */}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              title="Валюта відображення цін"
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
            >
              {Object.values(CURRENCIES).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>

            {/* Notifications Center Bell */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen((prev) => !prev)}
                className="relative p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 transition"
                title="Сповіщення"
              >
                <Bell className="w-5 h-5" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-teal-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadNotificationsCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setNotificationsOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 p-4 z-50">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                      <span className="text-sm font-black text-slate-900">Центр сповіщень</span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={markAllNotificationsRead}
                          className="text-xs font-bold text-teal-600 hover:underline"
                        >
                          Прочитати всі
                        </button>
                        <button
                          type="button"
                          onClick={() => setNotificationsOpen(false)}
                          className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                          title="Закрити"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  <div className="max-h-72 overflow-y-auto space-y-2.5">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 text-center py-6">Сповіщень немає</p>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`p-3 rounded-2xl border text-xs ${
                            n.read
                              ? 'bg-slate-50/60 border-slate-100 text-slate-600'
                              : 'bg-teal-50/50 border-teal-200 text-slate-800'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-2 font-bold text-slate-900">
                            <span>{n.title}</span>
                            <span className="text-[10px] text-slate-400 shrink-0">{n.time}</span>
                          </div>
                          <p className="mt-1 leading-relaxed">{n.text}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
                </>
              )}
            </div>

            {user ? (
              <>
                <button
                  onClick={() => {
                    setActivePage('profile');
                    setProfileTab('saved');
                  }}
                  className="relative p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 transition"
                  title="Збережені тури"
                >
                  <Heart className="w-5 h-5" />
                  {savedIds.length > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {savedIds.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActivePage(isAdmin ? 'admin' : 'profile')}
                  className="flex items-center gap-2.5 pl-2 pr-3.5 py-1.5 rounded-2xl border border-slate-200 hover:border-teal-500 bg-white transition"
                >
                  <AvatarBadge user={user} size="sm" />
                  <div className="hidden sm:block text-left">
                    <div className="text-xs font-bold text-slate-900 leading-tight">{user.name}</div>
                    <div className="text-[11px] text-teal-600 font-medium">
                      {isAdmin
                        ? 'Адміністратор'
                        : `${currentLoyalty.name} • ${user.bonusMiles} миль`}
                    </div>
                  </div>
                </button>

                <button
                  onClick={handleLogout}
                  title="Вийти з акаунту"
                  className="p-2.5 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openAuthModal('login')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-100 transition"
                >
                  <LogIn className="w-4 h-4" />
                  <span className="hidden sm:inline">Увійти</span>
                </button>
                <button
                  onClick={() => openAuthModal('register')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-md shadow-teal-600/20 transition"
                >
                  <UserPlus className="w-4 h-4" />
                  <span className="hidden sm:inline">Реєстрація</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden flex border-t border-slate-100 px-2 py-2 gap-1 overflow-x-auto bg-white">
          {[
            { id: 'home', label: 'Головна' },
            { id: 'catalog', label: 'Каталог' },
            { id: 'destinations', label: 'Напрямки' },
            { id: 'loyalty', label: 'VOYA Club' },
            ...(user ? [{ id: 'profile', label: 'Кабінет' }] : []),
            ...(isAdmin ? [{ id: 'admin', label: 'Адмін' }] : [])
          ].map((nav) => (
            <button
              key={nav.id}
              onClick={() => setActivePage(nav.id)}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold whitespace-nowrap ${
                activePage === nav.id ? 'bg-teal-600 text-white' : 'text-slate-600'
              }`}
            >
              {nav.label}
            </button>
          ))}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1">
        {/* ================= PAGE 1: HOME ================= */}
        {activePage === 'home' && (
          <div>
            <section className="relative overflow-hidden bg-slate-900 text-white">
              <img
                src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1800&q=80"
                alt="VOYA Hero"
                className="absolute inset-0 w-full h-full object-cover opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent" />

              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-teal-200 text-xs font-semibold uppercase tracking-wider mb-6">
                    <Sparkles className="w-3.5 h-3.5" />
                    Авторські маршрути та преміум-сервіс
                  </div>
                  <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] mb-4">
                    VOYA — <span className="text-teal-400">Travel beyond limits</span>
                  </h1>
                  <p className="text-lg sm:text-xl text-slate-200 mb-10 leading-relaxed max-w-2xl">
                    Відкривайте світ без компромісів: від вілл Амальфійського узбережжя до круїзів норвезькими фіордами та експедицій у Японію.
                  </p>
                </div>

                {/* Quick Search Bar */}
                <div className="bg-white rounded-3xl p-3 sm:p-4 shadow-2xl max-w-4xl text-slate-900 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <div className="sm:col-span-5 flex items-center gap-3 px-3 py-2 rounded-2xl bg-slate-50">
                    <MapPin className="w-5 h-5 text-teal-600 shrink-0" />
                    <div className="w-full">
                      <label className="block text-[11px] font-bold uppercase text-slate-400">
                        Куди вирушаємо?
                      </label>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Італія, Японія, Мальдіви..."
                        className="w-full bg-transparent text-sm font-semibold focus:outline-none text-slate-900 placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-4 flex items-center gap-3 px-3 py-2 rounded-2xl bg-slate-50">
                    <Compass className="w-5 h-5 text-teal-600 shrink-0" />
                    <div className="w-full">
                      <label className="block text-[11px] font-bold uppercase text-slate-400">
                        Формат відпочинку
                      </label>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full bg-transparent text-sm font-semibold focus:outline-none text-slate-900"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <button
                      onClick={() => setActivePage('catalog')}
                      className="w-full h-14 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition shadow-lg shadow-teal-600/25"
                    >
                      <Search className="w-5 h-5" />
                      Знайти тур
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Category Quick Pills */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-10">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.name}
                      onClick={() => {
                        setSelectedCategory(cat.name);
                        setActivePage('catalog');
                      }}
                      className="bg-white hover:bg-teal-50 border border-slate-200/80 hover:border-teal-300 rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center gap-2 transition group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-teal-50 group-hover:bg-teal-600 text-teal-600 group-hover:text-white flex items-center justify-center transition">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold text-slate-800">{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Featured Tours */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                    Вибір мандрівників VOYA
                  </span>
                  <h2 className="text-3xl font-black text-slate-900 mt-1">
                    Популярні тури сезону
                  </h2>
                </div>
                <button
                  onClick={() => setActivePage('catalog')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-800"
                >
                  Переглянути весь каталог ({tours.length})
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {tours.slice(0, 3).map((tour) => (
                  <TourCard
                    key={tour.id}
                    tour={tour}
                    formatMoney={formatMoney}
                    isSaved={savedIds.includes(tour.id)}
                    isWatched={watchedTourIds.includes(tour.id)}
                    isCompared={compareIds.includes(tour.id)}
                    onToggleSave={toggleSaveTour}
                    onToggleWatch={toggleWatchTour}
                    onToggleCompare={toggleCompareTour}
                    onSelect={openTourModal}
                  />
                ))}
              </div>

              {/* VOYA Club Promo Banner */}
              <div className="mt-16 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 p-8 sm:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
                    <Crown className="w-4 h-4" />
                    Програма привілеїв VOYA Club
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black">
                    Отримуйте до 20% кешбеку милями з кожної подорожі
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Накопичуйте милі за бронювання, запрошуйте друзів за персональним QR-кодом та оплачуйте до 30% вартості наступних турів милями.
                  </p>
                </div>
                <button
                  onClick={() => setActivePage('loyalty')}
                  className="px-6 py-3.5 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-sm transition shrink-0 flex items-center gap-2"
                >
                  Дізнатися про рівні
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ================= PAGE 2: CATALOG ================= */}
        {activePage === 'catalog' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-black text-slate-900">Каталог подорожей</h1>
                <p className="text-slate-600 mt-1">
                  Оберіть ідеальний маршрут, увімкніть сповіщення про знижки або порівняйте пропозиції
                </p>
              </div>
              {isAdmin && (
                <button
                  onClick={() => {
                    setActivePage('admin');
                    setAdminTab('tours');
                    openCreateTourModal();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
                >
                  <Plus className="w-4 h-4 text-teal-400" />
                  Додати новий тур
                </button>
              )}
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const active = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition ${
                      active
                        ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-teal-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {cat.name}
                  </button>
                );
              })}
            </div>

            {/* Filter Bar */}
            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm mb-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-4 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Пошук за країною чи назвою..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="md:col-span-4">
                <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
                  <span className="flex items-center gap-1">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-teal-600" />
                    Макс. бюджет:
                  </span>
                  <span className="text-teal-700">{formatMoney(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={5000}
                  step={100}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-teal-600 cursor-pointer"
                />
              </div>

              <div className="md:col-span-4 flex items-center gap-2">
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium"
                >
                  <option value="Всі">Усі регіони</option>
                  <option value="Європа">Європа</option>
                  <option value="Скандинавія">Скандинавія</option>
                  <option value="Азія">Азія</option>
                  <option value="Океанія">Океанія</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium"
                >
                  <option value="popular">За популярністю</option>
                  <option value="price-asc">Спочатку дешевші</option>
                  <option value="price-desc">Спочатку дорожчі</option>
                  <option value="rating">За рейтингом</option>
                </select>
              </div>
            </div>

            {/* Tours Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredTours.map((tour) => (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  formatMoney={formatMoney}
                  isSaved={savedIds.includes(tour.id)}
                  isWatched={watchedTourIds.includes(tour.id)}
                  isCompared={compareIds.includes(tour.id)}
                  onToggleSave={toggleSaveTour}
                  onToggleWatch={toggleWatchTour}
                  onToggleCompare={toggleCompareTour}
                  onSelect={openTourModal}
                />
              ))}
            </div>
          </section>
        )}

        {/* ================= PAGE 3: DESTINATIONS + INTERACTIVE MAP ================= */}
        {activePage === 'destinations' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Географія VOYA
              </span>
              <h1 className="text-3xl font-black text-slate-900 mt-1">Інтерактивна мапа та регіони</h1>
              <p className="text-slate-600 mt-2">
                Натискайте на точки на карті світу, щоб переглянути маршрут, або оберіть регіон нижче.
              </p>
            </div>

            {/* Interactive World Map Card */}
            <div className="bg-slate-900 rounded-3xl p-5 sm:p-8 text-white mb-12 shadow-xl border border-slate-800 space-y-5">
              {/* Панель вибору регіону (Зум-фокус) */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: "all", label: "Весь світ", zoom: 1, origin: "50% 50%" },
                    { id: "europe", label: "Європа", zoom: 2.15, origin: "53% 24%" },
                    { id: "asia", label: "Азія та Океанія", zoom: 1.85, origin: "81% 45%" },
                    { id: "americas", label: "Америка", zoom: 1.8, origin: "24% 44%" },
                    { id: "mea", label: "Близький Схід та Африка", zoom: 1.95, origin: "60% 48%" }
                  ].map((reg) => (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => {
                        setMapRegionFocus(reg.id);
                        setMapZoom(reg.zoom);
                        setMapPan({ x: 0, y: 0 });
                      }}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                        mapRegionFocus === reg.id
                          ? "bg-teal-500 text-slate-950 shadow-md shadow-teal-500/25"
                          : "bg-slate-800/90 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700"
                      }`}
                    >
                      {reg.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700 rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.max(1, +(z - 0.35).toFixed(2)))}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-black text-slate-200 hover:bg-slate-700 transition"
                    title="Зменшити масштаб"
                  >
                    −
                  </button>
                  <span className="px-2 text-[11px] font-bold text-teal-300 min-w-[44px] text-center">
                    {Math.round(mapZoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.min(2.6, +(z + 0.35).toFixed(2)))}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-black text-slate-200 hover:bg-slate-700 transition"
                    title="Збільшити масштаб"
                  >
                    +
                  </button>
                  {(mapZoom > 1 || mapPan.x !== 0 || mapPan.y !== 0) && (
                    <button
                      type="button"
                      onClick={() => {
                        setMapRegionFocus("all");
                        setMapZoom(1);
                        setMapPan({ x: 0, y: 0 });
                      }}
                      className="px-2 py-1 rounded-lg text-[11px] font-bold text-slate-300 hover:text-white hover:bg-slate-700 transition"
                    >
                      Скинути
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div
                  onPointerDown={(e) => {
                    if (e.target.closest("button")) return;
                    e.currentTarget.setPointerCapture?.(e.pointerId);
                    setMapDragStart({ x: e.clientX - mapPan.x, y: e.clientY - mapPan.y });
                  }}
                  onPointerMove={(e) => {
                    if (!mapDragStart) return;
                    const maxOffset = Math.max(120, (mapZoom - 1) * 380 + 120);
                    const nextX = Math.max(-maxOffset, Math.min(maxOffset, e.clientX - mapDragStart.x));
                    const nextY = Math.max(-maxOffset, Math.min(maxOffset, e.clientY - mapDragStart.y));
                    setMapPan({ x: nextX, y: nextY });
                  }}
                  onPointerUp={() => setMapDragStart(null)}
                  onPointerCancel={() => setMapDragStart(null)}
                  onWheel={(e) => {
                    e.preventDefault();
                    const delta = e.deltaY < 0 ? 0.2 : -0.2;
                    setMapZoom((z) => Math.max(1, Math.min(3, +(z + delta).toFixed(2))));
                  }}
                  className={`lg:col-span-8 relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 aspect-[2/1] min-h-[280px] max-h-[460px] w-full select-none touch-none ${
                    mapDragStart ? "cursor-grabbing" : "cursor-grab"
                  }`}
                >
                  {/* Декоративна координатна сітка */}
                  <div
                    className="absolute inset-0 opacity-15 pointer-events-none"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #2dd4bf 1px, transparent 1px), linear-gradient(to bottom, #2dd4bf 1px, transparent 1px)",
                      backgroundSize: "48px 48px"
                    }}
                  />

                  <div className="absolute top-3.5 left-4 z-30 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 backdrop-blur-sm text-xs font-bold text-teal-300">
                    <Globe className="w-4 h-4" />
                    <span>Маршрути VOYA ({tours.length}) · Наведіть або натисніть на точку</span>
                  </div>

                  {/* Масштабований контейнер мапи */}
                  <div
                    className={`w-full h-full relative ${mapDragStart ? "transition-none" : "transition-transform duration-300 ease-out"}`}
                    style={{
                      transform: `translate(${mapPan.x}px, ${mapPan.y}px) scale(${mapZoom})`,
                      transformOrigin:
                        mapRegionFocus === "europe"
                          ? "53% 24%"
                          : mapRegionFocus === "asia"
                          ? "81% 45%"
                          : mapRegionFocus === "americas"
                          ? "24% 44%"
                          : mapRegionFocus === "mea"
                          ? "60% 48%"
                          : "50% 50%"
                    }}
                  >
                    <img
                      src={worldMapSvg}
                      alt="Реальна карта світу"
                      draggable={false}
                      className="w-full h-full object-fill opacity-85 pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/50 pointer-events-none" />

                    {tours.map((t) => {
                      const coords = getRealWorldCoords(t);
                      const isSelected = selectedMapTour?.id === t.id;
                      const inverseScale = 1 / Math.pow(mapZoom, 0.72);
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSelectedMapTourId(t.id)}
                          style={{
                            left: `${coords.x}%`,
                            top: `${coords.y}%`,
                            transform: `translate(-50%, -50%) scale(${inverseScale})`
                          }}
                          className={`absolute group flex items-center gap-1.5 transition-all duration-200 ${
                            isSelected ? "z-30" : "z-10 hover:z-40"
                          }`}
                        >
                          <span
                            className={`relative flex items-center justify-center rounded-full border-2 border-white shadow-lg transition-transform ${
                              isSelected
                                ? "w-5 h-5 bg-amber-400 ring-4 ring-amber-400/40 scale-110"
                                : "w-3.5 h-3.5 bg-teal-400 group-hover:w-4.5 group-hover:h-4.5 group-hover:bg-amber-300"
                            }`}
                          />
                          {/* Підпис показується тільки для активного туру або при наведенні курсора */}
                          <span
                            className={`absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap shadow-xl transition-all duration-150 pointer-events-none ${
                              isSelected
                                ? "opacity-100 translate-y-0 bg-white text-slate-900 ring-2 ring-amber-400"
                                : "opacity-0 group-hover:opacity-100 -translate-y-0.5 group-hover:translate-y-0 bg-slate-900/95 text-white border border-teal-400/60"
                            }`}
                          >
                            {t.country} · {formatMoney(t.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedMapTour && (
                <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
                  <div>
                    <img
                      src={selectedMapTour.imageUrl}
                      alt={selectedMapTour.title}
                      className="w-full h-40 object-cover rounded-xl mb-4"
                    />
                    <span className="text-[11px] font-bold uppercase text-teal-400">
                      {selectedMapTour.country} • {selectedMapTour.durationDays} днів
                    </span>
                    <h3 className="text-lg font-black text-white mt-1">{selectedMapTour.title}</h3>
                    <p className="text-xs text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                      {selectedMapTour.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-slate-400 block">Вартість від</span>
                      <span className="text-xl font-black text-teal-300">
                        {formatMoney(selectedMapTour.price)}
                      </span>
                    </div>
                    <button
                      onClick={() => openTourModal(selectedMapTour)}
                      className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-black transition"
                    >
                      Відкрити тур
                    </button>
                  </div>
                </div>
              )}
              </div>

              {/* Швидкий вибір країни одним кліком під мапою */}
              <div className="pt-3 border-t border-slate-800/90">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Швидкий перехід по країнах:
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                  {Array.from(
                    new Map(
                      tours.map((t) => [
                        (t.country || "").trim().toLowerCase(),
                        t
                      ])
                    ).values()
                  ).map((t) => {
                    const countryKey = (t.country || "").trim().toLowerCase();
                    const activeCountryKey = (selectedMapTour?.country || "").trim().toLowerCase();
                    const active = countryKey && countryKey === activeCountryKey;
                    const countInCountry = tours.filter(
                      (item) => (item.country || "").trim().toLowerCase() === countryKey
                    ).length;
                    return (
                      <button
                        key={countryKey || t.id}
                        type="button"
                        onClick={() => setSelectedMapTourId(t.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                          active
                            ? "bg-amber-400 text-slate-950 font-bold"
                            : "bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white"
                        }`}
                      >
                        {t.country}{countInCountry > 1 ? ` (${countInCountry})` : ""}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {DESTINATIONS.map((dest) => (
                <div
                  key={dest.region}
                  onClick={() => {
                    setSelectedRegion(dest.region);
                    setSelectedCategory('Всі');
                    setActivePage('catalog');
                  }}
                  className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-md"
                >
                  <img
                    src={dest.image}
                    alt={dest.region}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/30 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-7 flex items-end justify-between text-white">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-teal-500/90 text-xs font-bold mb-2">
                        {tours.filter((t) => getTourRegion(t) === dest.region).length} пропозицій
                      </span>
                      <h3 className="text-2xl font-black">{dest.region}</h3>
                      <p className="text-sm text-slate-200 mt-0.5">{dest.subtitle}</p>
                    </div>
                    <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-teal-600 transition">
                      <ChevronRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= PAGE: VOYA CLUB LOYALTY + REFERRAL QR ================= */}
        {activePage === 'loyalty' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
                <Crown className="w-4 h-4 text-amber-500" />
                Програма лояльності VOYA Club
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
                Подорожуйте більше — отримуйте привілеї
              </h1>
              <p className="text-slate-600 mt-2 leading-relaxed">
                10 миль = {formatMoney(1)} знижки. Милі нараховуються автоматично після кожного підтвердженого бронювання та за запрошення друзів.
              </p>
            </div>

            {user && (
              <div
                className={`rounded-3xl bg-gradient-to-r ${currentLoyalty.color} p-7 sm:p-8 text-white mb-10 shadow-xl`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-teal-300 font-bold">
                      Ваш поточний статус
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <h2 className="text-3xl font-black">{currentLoyalty.name}</h2>
                      <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
                        Кешбек {currentLoyalty.cashbackPercent}%
                      </span>
                    </div>
                    <p className="text-sm text-slate-200 mt-2">
                      Доступно:{' '}
                      <strong className="text-white">
                        {(user.bonusMiles || 0).toLocaleString()} миль
                      </strong>{' '}
                      (знижка до {formatMoney(Math.floor((user.bonusMiles || 0) * 0.1))})
                    </p>
                  </div>

                  {nextLoyalty ? (
                    <div className="md:w-80 bg-white/10 backdrop-blur-xs rounded-2xl p-4">
                      <div className="flex justify-between text-xs font-bold mb-2">
                        <span>Прогрес до {nextLoyalty.name}</span>
                        <span>
                          {user.bonusMiles || 0} / {nextLoyalty.minMiles} миль
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-white/20 overflow-hidden">
                        <div
                          className="h-full bg-teal-400 rounded-full transition-all"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round(((user.bonusMiles || 0) / nextLoyalty.minMiles) * 100)
                            )}%`
                          }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-200 mt-2">
                        Залишилось{' '}
                        {Math.max(0, nextLoyalty.minMiles - (user.bonusMiles || 0)).toLocaleString()}{' '}
                        миль до підвищення рівня
                      </p>
                    </div>
                  ) : (
                    <div className="px-4 py-3 rounded-2xl bg-white/15 text-xs font-bold">
                      Ви досягли максимального рівня VOYA Platinum!
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Referral Program Card with QR Code */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold mb-2">
                  <Share2 className="w-3.5 h-3.5" />
                  Приведи друга — бонус +500 миль кожному
                </div>
                <h3 className="text-xl font-black text-slate-900">
                  Поділіться QR-кодом або запрошенням з друзями
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Відскануйте QR-код камерою смартфона або скопіюйте реферальний код. Коли друг зареєструється за вашим запрошенням, обидва акаунти отримають +500 бонусних миль.
                </p>

                {user ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <div className="px-4 py-2.5 rounded-xl bg-slate-100 font-mono text-sm font-black text-slate-900 border border-slate-200">
                      {getReferralCodeForUser(user)}
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(getReferralCodeForUser(user));
                        showToast('Реферальний код скопійовано!');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Копіювати код
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(referralShareLink);
                        showToast('Посилання-запрошення скопійовано!');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      Посилання
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => openAuthModal('register')}
                    className="mt-4 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                  >
                    Увійти, щоб отримати персональний QR-код
                  </button>
                )}
              </div>

              {user && (
                <div className="flex flex-col items-center bg-slate-50 p-4 rounded-2xl border border-slate-200/80 shrink-0">
                  <QrCodeSvg value={referralShareLink} size={132} />
                  <span className="text-[11px] font-mono font-bold text-slate-500 mt-2 flex items-center gap-1">
                    <QrCode className="w-3.5 h-3.5 text-teal-600" />
                    Скануй для +500 миль
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {LOYALTY_TIERS.map((tier) => {
                const isCurrent = user && currentLoyalty.name === tier.name;
                return (
                  <div
                    key={tier.name}
                    className={`bg-white rounded-3xl p-6 border flex flex-col justify-between transition ${
                      isCurrent
                        ? 'border-teal-500 ring-2 ring-teal-500/20 shadow-lg'
                        : 'border-slate-200/80 shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-black border ${tier.badgeClass}`}
                        >
                          {tier.name}
                        </span>
                        {isCurrent && (
                          <span className="text-[11px] font-bold text-teal-600">Ваш рівень</span>
                        )}
                      </div>

                      <div className="text-2xl font-black text-slate-900">
                        {tier.cashbackPercent}%{' '}
                        <span className="text-xs font-semibold text-slate-500">милями</span>
                      </div>
                      <div className="text-xs text-slate-400 mt-1 mb-5">
                        {tier.minMiles === 0
                          ? 'Одразу після реєстрації (+500 миль)'
                          : `Від ${tier.minMiles.toLocaleString()} накопичених миль`}
                      </div>

                      <div className="space-y-2.5">
                        {tier.perks.map((perk, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                            <span>{perk}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => (user ? setActivePage('catalog') : openAuthModal('register'))}
                      className="mt-6 w-full py-2.5 rounded-xl bg-slate-100 hover:bg-teal-600 text-slate-800 hover:text-white text-xs font-bold transition"
                    >
                      {user ? 'Обрати подорож' : 'Приєднатися до клубу'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ================= PAGE 4: USER PROFILE ================= */}
        {activePage === 'profile' && user && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Sidebar Profile Card */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <AvatarBadge user={user} size="md" />
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200">
                        <Award className="w-3.5 h-3.5" />
                        {isAdmin ? 'Адміністратор' : `VOYA ${currentLoyalty.name}`}
                      </span>
                      <h2 className="text-xl font-black text-slate-900 mt-1 truncate">{user.name}</h2>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                  </div>

                  {/* Loyalty Card */}
                  <div
                    className={`rounded-2xl bg-gradient-to-br ${currentLoyalty.color} p-5 text-white mb-6`}
                  >
                    <div className="flex justify-between items-center text-xs text-slate-300 mb-1">
                      <span>Баланс VOYA Miles</span>
                      <button
                        type="button"
                        onClick={() => setActivePage('loyalty')}
                        className="uppercase tracking-wider text-teal-300 hover:underline font-bold"
                      >
                        {currentLoyalty.name} ({currentLoyalty.cashbackPercent}%)
                      </button>
                    </div>
                    <div className="text-3xl font-black tracking-tight">
                      {(user.bonusMiles || 0).toLocaleString()}{' '}
                      <span className="text-sm font-medium text-teal-300">миль</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-2">
                      Еквівалент знижки {formatMoney(Math.floor((user.bonusMiles || 0) * 0.1))} на наступну подорож
                    </p>
                  </div>

                  {/* Cabinet Menu */}
                  <div className="space-y-1.5">
                    {[
                      {
                        id: 'bookings',
                        label: 'Мої бронювання',
                        count: userBookingCounts.confirmed,
                        icon: Ticket
                      },
                      {
                        id: 'saved',
                        label: 'Збережені тури',
                        count: savedToursList.length,
                        icon: Heart
                      },
                      { id: 'settings', label: 'Особисті дані та фото', icon: UserCheck }
                    ].map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setProfileTab(tab.id)}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition ${
                            profileTab === tab.id
                              ? 'bg-teal-50 text-teal-700'
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <Icon className="w-4 h-4" />
                            {tab.label}
                          </span>
                          {tab.count !== undefined && (
                            <span className="px-2 py-0.5 rounded-full bg-white text-xs font-bold shadow-xs">
                              {tab.count}
                            </span>
                          )}
                        </button>
                      );
                    })}

                    <div className="pt-3 mt-3 border-t border-slate-100">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-rose-600 hover:bg-rose-50 transition"
                      >
                        <LogOut className="w-4 h-4" />
                        Вийти з акаунту
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Cabinet Area */}
              <div className="lg:col-span-8">
                {profileTab === 'bookings' && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="text-2xl font-black text-slate-900">Мої бронювання</h2>
                      <button
                        onClick={() => setActivePage('catalog')}
                        className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl transition"
                      >
                        + Нова подорож
                      </button>
                    </div>

                    {bookings.length > 0 && (
                      <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {[
                            { id: 'Всі', label: 'Усі', count: userBookingCounts.all },
                            {
                              id: 'Підтверджено',
                              label: 'Активні',
                              count: userBookingCounts.confirmed
                            },
                            {
                              id: 'Скасовано',
                              label: 'Скасовані',
                              count: userBookingCounts.cancelled
                            }
                          ].map((tab) => (
                            <button
                              key={tab.id}
                              onClick={() => setUserBookingFilter(tab.id)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                                userBookingFilter === tab.id
                                  ? 'bg-slate-900 text-white shadow-xs'
                                  : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/70'
                              }`}
                            >
                              <span>{tab.label}</span>
                              <span
                                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                                  userBookingFilter === tab.id
                                    ? 'bg-white/20 text-white'
                                    : 'bg-white text-slate-700'
                                }`}
                              >
                                {tab.count}
                              </span>
                            </button>
                          ))}
                        </div>

                        <div className="relative sm:w-56">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={userBookingSearch}
                            onChange={(e) => setUserBookingSearch(e.target.value)}
                            placeholder="Код або країна..."
                            className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium focus:outline-none focus:border-teal-500"
                          />
                        </div>
                      </div>
                    )}

                    {bookings.length === 0 ? (
                      <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                        <Ticket className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <p className="font-bold text-slate-800">У вас поки немає активних бронювань</p>
                      </div>
                    ) : filteredUserBookings.length === 0 ? (
                      <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
                        <p className="font-bold text-slate-800">
                          За обраним фільтром бронювань не знайдено
                        </p>
                        <button
                          onClick={() => {
                            setUserBookingFilter('Всі');
                            setUserBookingSearch('');
                          }}
                          className="mt-3 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition"
                        >
                          Скинути фільтри
                        </button>
                      </div>
                    ) : (
                      filteredUserBookings.map((b) => (
                        <div
                          key={b.id}
                          className={`bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row gap-5 transition ${
                            b.status === 'Скасовано' ? 'opacity-75' : ''
                          }`}
                        >
                          <img
                            src={b.imageUrl}
                            alt={b.tourTitle}
                            className="w-full sm:w-44 h-36 rounded-2xl object-cover shrink-0"
                          />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                                <span className="text-xs font-mono font-bold text-slate-400">
                                  Код: {b.id}
                                </span>
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                    BOOKING_STATUS_STYLES[b.status] ||
                                    'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  }`}
                                >
                                  {b.status}
                                </span>
                              </div>
                              <h3 className="text-lg font-bold text-slate-900">{b.tourTitle}</h3>
                              <div className="flex flex-wrap gap-4 text-xs text-slate-500 mt-2">
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5 text-teal-600" />
                                  {b.country}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5 text-teal-600" />
                                  Виліт: {b.startDate}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Users className="w-3.5 h-3.5 text-teal-600" />
                                  {b.guests} туристів
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-4 border-t border-slate-100">
                              <div>
                                <span className="text-xs text-slate-400">Оплачено: </span>
                                <span className="text-lg font-black text-slate-900">
                                  {formatMoney(b.totalPrice)}
                                </span>
                              </div>
                              {b.status !== 'Скасовано' && (
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => {
                                      downloadElectronicVoucher(b, user);
                                      showToast(`QR-ваучер ${b.id} завантажено`);
                                    }}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-teal-50 text-teal-700 hover:bg-teal-600 hover:text-white transition"
                                  >
                                    <QrCode className="w-3.5 h-3.5" />
                                    QR-Ваучер
                                  </button>
                                  <button
                                    onClick={() => handleCancelBooking(b.id)}
                                    className="px-3.5 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
                                  >
                                    Скасувати
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {profileTab === 'saved' && (
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 mb-5">Збережені маршрути</h2>
                    {savedToursList.length === 0 ? (
                      <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                        <Heart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <p className="font-bold text-slate-800">У вас поки немає збережених маршрутів</p>
                        <button
                          onClick={() => setActivePage('catalog')}
                          className="mt-4 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl transition"
                        >
                          Перейти до каталогу
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {savedToursList.map((tour) => (
                          <TourCard
                            key={tour.id}
                            tour={tour}
                            formatMoney={formatMoney}
                            isSaved={true}
                            isWatched={watchedTourIds.includes(tour.id)}
                            isCompared={compareIds.includes(tour.id)}
                            onToggleSave={toggleSaveTour}
                            onToggleWatch={toggleWatchTour}
                            onToggleCompare={toggleCompareTour}
                            onSelect={openTourModal}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {profileTab === 'settings' && (
                  <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm">
                    <h2 className="text-2xl font-black text-slate-900 mb-6">Налаштування профілю та фото</h2>

                    {profileError && (
                      <div className="mb-4 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{profileError}</span>
                      </div>
                    )}

                    <form onSubmit={handleUpdateProfile} className="space-y-5 max-w-lg">
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                        <AvatarBadge user={user} size="lg" />
                        <div className="flex-1 space-y-2">
                          <div className="text-xs font-bold text-slate-700">Фото профілю</div>
                          <div className="flex flex-wrap gap-2">
                            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-teal-500 text-xs font-bold text-slate-700 cursor-pointer transition">
                              <Upload className="w-3.5 h-3.5 text-teal-600" />
                              Завантажити з комп'ютера
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleAuthFileUpload(e, 'profile')}
                                className="hidden"
                              />
                            </label>
                            {user.avatarUrl && (
                              <button
                                type="button"
                                onClick={() => setUser({ ...user, avatarUrl: '' })}
                                className="px-3 py-1.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50"
                              >
                                Видалити фото
                              </button>
                            )}
                          </div>
                          <input
                            type="url"
                            placeholder="Або вставте пряме посилання на фото (https://...)"
                            value={user.avatarUrl || ''}
                            onChange={(e) => setUser({ ...user, avatarUrl: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                          Ім'я та прізвище
                        </label>
                        <input
                          type="text"
                          required
                          value={user.name}
                          onChange={(e) => setUser({ ...user, name: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                          Електронна пошта
                        </label>
                        <input
                          type="email"
                          disabled
                          value={user.email}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 text-sm font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                          Номер телефону (10–12 цифр)
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+380 (67) 123-45-67"
                          value={user.phone}
                          onChange={(e) =>
                            setUser({ ...user, phone: formatPhoneInput(e.target.value) })
                          }
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium"
                        />
                        <p className="text-[11px] text-slate-400 mt-1">
                          Введено цифр: {(user.phone || '').replace(/\D/g, '').length} / 12
                        </p>
                      </div>
                      <button
                        type="submit"
                        className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-sm transition"
                      >
                        Зберегти зміни
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ================= PAGE 5: ADMIN PANEL + FULL CRM & CHARTS ================= */}
        {activePage === 'admin' && isAdmin && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-amber-400 text-xs font-bold mb-2">
                  <Shield className="w-3.5 h-3.5" />
                  Панель керування адміністратора
                </div>
                <h1 className="text-3xl font-black text-slate-900">Управління VOYA</h1>
                <p className="text-sm text-slate-600 mt-1">
                  Керуйте каталогом, редагуйте замовлення, додавайте нотатки та аналізуйте продажі
                </p>
              </div>
              <button
                onClick={openCreateTourModal}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold shadow-lg shadow-teal-600/20 transition"
              >
                <Plus className="w-5 h-5" />
                Додати новий тур
              </button>
            </div>

            {adminSeatAlerts.length > 0 && (
              <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-black">Контроль заповненості груп:</span> на{' '}
                    <strong>{adminSeatAlerts.length}</strong> вильотів залишилося ≤2 вільних місць (
                    {adminSeatAlerts
                      .slice(0, 2)
                      .map((a) => `${a.title} — ${a.date}: залишилось ${a.left} місць`)
                      .join('; ')}
                    ).
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
              <div
                onClick={() => setAdminTab('tours')}
                className={`bg-white p-6 rounded-3xl border shadow-sm cursor-pointer transition ${
                  adminTab === 'tours'
                    ? 'border-teal-500 ring-2 ring-teal-500/15'
                    : 'border-slate-200/80 hover:border-teal-300'
                }`}
              >
                <div className="text-xs font-bold uppercase text-slate-400">Активних турів у каталозі</div>
                <div className="text-3xl font-black text-slate-900 mt-1">{tours.length}</div>
              </div>
              <div
                onClick={() => setAdminTab('bookings')}
                className={`bg-white p-6 rounded-3xl border shadow-sm cursor-pointer transition ${
                  adminTab === 'bookings'
                    ? 'border-teal-500 ring-2 ring-teal-500/15'
                    : 'border-slate-200/80 hover:border-teal-300'
                }`}
              >
                <div className="text-xs font-bold uppercase text-slate-400">Усього бронювань клієнтів</div>
                <div className="text-3xl font-black text-teal-600 mt-1">{allBookingsAdmin.length}</div>
              </div>
              <div
                onClick={() => setAdminTab('analytics')}
                className={`bg-white p-6 rounded-3xl border shadow-sm cursor-pointer transition ${
                  adminTab === 'analytics'
                    ? 'border-teal-500 ring-2 ring-teal-500/15'
                    : 'border-slate-200/80 hover:border-teal-300'
                }`}
              >
                <div className="text-xs font-bold uppercase text-slate-400">Загальна виручка (активні)</div>
                <div className="text-3xl font-black text-slate-900 mt-1">
                  {formatMoney(adminAnalytics.totalRevenue)}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex flex-wrap bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-xs gap-1">
                <button
                  onClick={() => setAdminTab('tours')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition ${
                    adminTab === 'tours'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Compass className="w-4 h-4" />
                  Каталог турів ({tours.length})
                </button>
                <button
                  onClick={() => {
                    setAdminTab('bookings');
                    fetchAllAdminBookings();
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition ${
                    adminTab === 'bookings'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Ticket className="w-4 h-4" />
                  Бронювання клієнтів ({allBookingsAdmin.length})
                </button>
                <button
                  onClick={() => {
                    setAdminTab('analytics');
                    fetchAllAdminBookings();
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition ${
                    adminTab === 'analytics'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  Аналітика продажів
                </button>
              </div>
            </div>

            {adminTab === 'tours' && (
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="font-black text-slate-900">Каталог турів</h2>
                  <span className="text-xs text-slate-400">Редагування, дублювання та ціни</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500 border-b border-slate-100">
                        <th className="py-3.5 px-5">ID</th>
                        <th className="py-3.5 px-5">Тур</th>
                        <th className="py-3.5 px-5">Категорія</th>
                        <th className="py-3.5 px-5">Тривалість</th>
                        <th className="py-3.5 px-5">Ціна</th>
                        <th className="py-3.5 px-5 text-right">Дії</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {tours.map((t) => (
                        <tr key={t.id} className="hover:bg-slate-50/80 transition">
                          <td className="py-4 px-5 font-mono text-xs font-bold text-slate-400">
                            #{t.id}
                          </td>
                          <td className="py-4 px-5">
                            <div className="flex items-center gap-3">
                              <img
                                src={t.imageUrl}
                                alt={t.title}
                                className="w-12 h-12 rounded-xl object-cover shrink-0"
                              />
                              <div>
                                <div className="font-bold text-slate-900">{t.title}</div>
                                <div className="text-xs text-slate-500">{t.country}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-5">
                            <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold">
                              {t.category}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-slate-600">{t.durationDays} днів</td>
                          <td className="py-4 px-5 font-black text-slate-900">
                            {formatMoney(t.price)}
                          </td>
                          <td className="py-4 px-5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                onClick={() => openEditTourModal(t)}
                                title="Редагувати тур"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-600 text-slate-700 hover:text-white text-xs font-bold transition"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                Редагувати
                              </button>
                              <button
                                onClick={() => handleDuplicateTourAdmin(t)}
                                title="Створити копію туру"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-800 text-slate-700 hover:text-white text-xs font-bold transition"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                Копія
                              </button>
                              <button
                                onClick={() => handleDeleteTourAdmin(t)}
                                title="Видалити тур"
                                className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {adminTab === 'bookings' && (
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {['Всі', 'Підтверджено', 'Очікує оплати', 'Завершено', 'Скасовано'].map(
                      (st) => (
                        <button
                          key={st}
                          onClick={() => setBookingFilterStatus(st)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                            bookingFilterStatus === st
                              ? 'bg-teal-600 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {st}
                        </button>
                      )
                    )}
                  </div>

                  <div className="relative lg:w-72">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={adminBookingSearch}
                      onChange={(e) => setAdminBookingSearch(e.target.value)}
                      placeholder="Пошук за клієнтом, кодом, туром..."
                      className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium focus:outline-none focus:border-teal-500"
                    />
                  </div>
                </div>

                {filteredAdminBookings.length === 0 ? (
                  <div className="p-12 text-center">
                    <Ticket className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="font-bold text-slate-800">Бронювань за обраним запитом немає</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500 border-b border-slate-100">
                          <th className="py-3.5 px-5">Код</th>
                          <th className="py-3.5 px-5">Клієнт</th>
                          <th className="py-3.5 px-5">Тур та нотатка</th>
                          <th className="py-3.5 px-5">Дата / Гості</th>
                          <th className="py-3.5 px-5">Сума</th>
                          <th className="py-3.5 px-5">Статус</th>
                          <th className="py-3.5 px-5 text-right">Дії</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {filteredAdminBookings.map((b) => (
                          <tr key={b.id} className="hover:bg-slate-50/80 transition">
                            <td className="py-4 px-5 font-mono text-xs font-bold text-slate-500">
                              {b.id}
                            </td>
                            <td className="py-4 px-5">
                              <div className="font-bold text-slate-900">{b.customerName}</div>
                              <div className="text-xs text-slate-500">{b.customerEmail}</div>
                            </td>
                            <td className="py-4 px-5">
                              <div className="font-bold text-slate-900">{b.tourTitle}</div>
                              <div className="text-xs text-teal-600 font-medium">{b.country}</div>
                              {b.adminNote && (
                                <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-800">
                                  <StickyNote className="w-3 h-3 shrink-0" />
                                  <span>{b.adminNote}</span>
                                </div>
                              )}
                            </td>
                            <td className="py-4 px-5 text-xs text-slate-600">
                              <div className="font-semibold text-slate-800">{b.startDate}</div>
                              <div>
                                {b.guests} ос. {b.insurance ? '• зі страхуванням' : ''}
                              </div>
                            </td>
                            <td className="py-4 px-5 font-black text-slate-900">
                              {formatMoney(b.totalPrice)}
                            </td>
                            <td className="py-4 px-5">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                  BOOKING_STATUS_STYLES[b.status] ||
                                  'bg-emerald-50 text-emerald-700 border-emerald-200'
                                }`}
                              >
                                {b.status}
                              </span>
                            </td>
                            <td className="py-4 px-5 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  onClick={() => openEditBookingAdmin(b)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white transition"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  Керувати
                                </button>
                                <button
                                  onClick={() => downloadElectronicVoucher(b, user)}
                                  title="Завантажити QR-ваучер"
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-teal-50 text-teal-700 hover:bg-teal-600 hover:text-white transition"
                                >
                                  <QrCode className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {adminTab === 'analytics' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-teal-600" />
                        Що найкраще продається (Топ турів)
                      </h3>
                      <span className="text-xs font-bold text-slate-400">За виручкою</span>
                    </div>
                    <p className="text-xs text-slate-500 mb-6">
                      Рейтинг найприбутковіших маршрутів та кількість заброньованих туристів
                    </p>

                    {adminAnalytics.topTours.length === 0 ? (
                      <p className="text-sm text-slate-400 py-8 text-center">
                        Поки немає активних бронювань для побудови графіка
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {adminAnalytics.topTours.map((item, idx) => {
                          const maxRev = adminAnalytics.topTours[0]?.revenue || 1;
                          const pct = Math.max(10, Math.round((item.revenue / maxRev) * 100));
                          return (
                            <div key={item.title}>
                              <div className="flex justify-between items-baseline gap-2 text-xs font-bold mb-1.5">
                                <span className="text-slate-900 truncate">
                                  #{idx + 1} {item.title}{' '}
                                  <span className="text-slate-400 font-normal">
                                    ({item.count} зам. • {item.guests} ос.)
                                  </span>
                                </span>
                                <span className="text-teal-700 shrink-0">
                                  {formatMoney(item.revenue)}
                                </span>
                              </div>
                              <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-teal-600 to-emerald-400 rounded-full transition-all"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-5 bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-black text-slate-900 mb-1">Зведена воронка</h3>
                      <p className="text-xs text-slate-500 mb-5">Ключові показники ефективності</p>

                      <div className="space-y-3">
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-600">Середній чек замовлення</span>
                          <span className="text-lg font-black text-slate-900">
                            {formatMoney(adminAnalytics.avgOrder)}
                          </span>
                        </div>
                        <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-100 flex justify-between items-center">
                          <span className="text-xs font-bold text-teal-900">Відправлено туристів</span>
                          <span className="text-lg font-black text-teal-700">
                            {adminAnalytics.totalGuests} ос.
                          </span>
                        </div>
                        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 flex justify-between items-center">
                          <span className="text-xs font-bold text-emerald-800">Активних замовлень</span>
                          <span className="text-lg font-black text-emerald-700">
                            {adminAnalytics.confirmedCount}
                          </span>
                        </div>
                        <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 flex justify-between items-center">
                          <span className="text-xs font-bold text-rose-800">Скасовано замовлень</span>
                          <span className="text-lg font-black text-rose-700">
                            {adminAnalytics.cancelledCount}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm">
                    <h3 className="text-base font-black text-slate-900 mb-4">
                      Популярність країн
                    </h3>
                    {adminAnalytics.topCountries.length === 0 ? (
                      <p className="text-xs text-slate-400 py-6 text-center">Немає даних</p>
                    ) : (
                      <div className="space-y-3.5">
                        {adminAnalytics.topCountries.map((c) => {
                          const maxC = adminAnalytics.topCountries[0]?.revenue || 1;
                          const pct = Math.max(10, Math.round((c.revenue / maxC) * 100));
                          return (
                            <div key={c.country}>
                              <div className="flex justify-between text-xs font-bold mb-1">
                                <span>
                                  {c.country} ({c.count})
                                </span>
                                <span className="text-slate-700">{formatMoney(c.revenue)}</span>
                              </div>
                              <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  className="h-full bg-indigo-600 rounded-full"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm">
                    <h3 className="text-base font-black text-slate-900 mb-4">
                      Продажі за категоріями відпочинку
                    </h3>
                    {adminAnalytics.topCategories.length === 0 ? (
                      <p className="text-xs text-slate-400 py-6 text-center">Немає даних</p>
                    ) : (
                      <div className="space-y-3.5">
                        {adminAnalytics.topCategories.map((cat) => {
                          const maxCat = adminAnalytics.topCategories[0]?.revenue || 1;
                          const pct = Math.max(10, Math.round((cat.revenue / maxCat) * 100));
                          return (
                            <div key={cat.category}>
                              <div className="flex justify-between text-xs font-bold mb-1">
                                <span>
                                  {cat.category} ({cat.count})
                                </span>
                                <span className="text-slate-700">{formatMoney(cat.revenue)}</span>
                              </div>
                              <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  className="h-full bg-amber-500 rounded-full"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black text-white tracking-tight">VOYA</span>
              <span className="text-xs text-teal-400 block">Travel beyond limits</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-xs">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-teal-500" /> +380 (800) 300-88-90
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-teal-500" /> concierge@voya.travel
            </span>
          </div>
          <div className="text-xs text-slate-500">
            © 2026 VOYA Travel Agency. Усі права захищено.
          </div>
        </div>
      </footer>

      {/* ================= ADMIN EDIT BOOKING & INTERNAL NOTE MODAL ================= */}
      {editingBookingModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-7 shadow-2xl relative">
            <button
              onClick={() => setEditingBookingModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-black text-slate-900 mb-1">
              Керування замовленням {editingBookingModal.id}
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              {editingBookingModal.customerName} • {editingBookingModal.tourTitle}
            </p>

            <form onSubmit={handleSaveBookingAdmin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Статус бронювання
                </label>
                <select
                  value={adminBookingEditForm.status}
                  onChange={(e) =>
                    setAdminBookingEditForm({ ...adminBookingEditForm, status: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                >
                  <option value="Підтверджено">Підтверджено</option>
                  <option value="Очікує оплати">Очікує оплати</option>
                  <option value="Завершено">Завершено</option>
                  <option value="Скасовано">Скасовано</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Дата вильоту
                  </label>
                  <input
                    type="date"
                    value={adminBookingEditForm.startDate}
                    onChange={(e) =>
                      setAdminBookingEditForm({
                        ...adminBookingEditForm,
                        startDate: e.target.value
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Кількість осіб
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={adminBookingEditForm.guests}
                    onChange={(e) =>
                      setAdminBookingEditForm({
                        ...adminBookingEditForm,
                        guests: Number(e.target.value)
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Внутрішня нотатка менеджера (видна лише адміну)
                </label>
                <textarea
                  rows={3}
                  placeholder="Напр.: Потрібен трансфер з дитячим кріслом, оплата частинами..."
                  value={adminBookingEditForm.adminNote}
                  onChange={(e) =>
                    setAdminBookingEditForm({
                      ...adminBookingEditForm,
                      adminNote: e.target.value
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingBookingModal(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
                >
                  Скасувати
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition"
                >
                  Зберегти зміни
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= COMPARE TOURS MODAL ================= */}
      {compareModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-5xl w-full p-7 shadow-2xl relative my-8">
            <button
              onClick={() => setCompareModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-2xl font-black text-slate-900 mb-1">Порівняння маршрутів</h2>
            <p className="text-xs text-slate-500 mb-6">
              Зіставте ключові параметри обраних турів, щоб обрати найкращий
            </p>

            {comparedToursList.length === 0 ? (
              <p className="text-sm text-slate-500 py-8 text-center">
                Оберіть тури для порівняння натиснувши іконку ваг на картці туру.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="py-3 px-4 text-xs font-bold uppercase text-slate-400 w-44">
                        Параметр
                      </th>
                      {comparedToursList.map((t) => (
                        <th key={t.id} className="py-3 px-4 align-top">
                          <img
                            src={t.imageUrl}
                            alt={t.title}
                            className="w-full h-32 object-cover rounded-2xl mb-2"
                          />
                          <div className="font-black text-slate-900 text-sm">{t.title}</div>
                          <div className="text-xs text-teal-600 font-bold">{t.country}</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    <tr>
                      <td className="py-3.5 px-4 font-bold text-slate-500">Вартість за особу</td>
                      {comparedToursList.map((t) => (
                        <td key={t.id} className="py-3.5 px-4 font-black text-lg text-slate-900">
                          {formatMoney(t.price)}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 px-4 font-bold text-slate-500">Тривалість</td>
                      {comparedToursList.map((t) => (
                        <td key={t.id} className="py-3.5 px-4 font-semibold">
                          {t.durationDays} днів
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 px-4 font-bold text-slate-500">Категорія</td>
                      {comparedToursList.map((t) => (
                        <td key={t.id} className="py-3.5 px-4">
                          {t.category}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 px-4 font-bold text-slate-500">Транспорт</td>
                      {comparedToursList.map((t) => (
                        <td key={t.id} className="py-3.5 px-4">
                          {t.transport}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 px-4 font-bold text-slate-500">Харчування</td>
                      {comparedToursList.map((t) => (
                        <td key={t.id} className="py-3.5 px-4">
                          {t.meals}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 px-4 font-bold text-slate-500">Рейтинг</td>
                      {comparedToursList.map((t) => (
                        <td key={t.id} className="py-3.5 px-4 font-bold text-amber-600">
                          ★ {t.rating} ({t.reviewsCount})
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-4 px-4" />
                      {comparedToursList.map((t) => (
                        <td key={t.id} className="py-4 px-4">
                          <button
                            onClick={() => {
                              setCompareModalOpen(false);
                              openTourModal(t);
                            }}
                            className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition"
                          >
                            Забронювати
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= ADMIN CREATE / EDIT TOUR MODAL ================= */}
      {tourEditorOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-7 shadow-2xl relative my-8">
            <button
              onClick={() => setTourEditorOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-2xl font-black text-slate-900 mb-1">
              {editingTourId ? `Редагування туру #${editingTourId}` : 'Створення нового туру'}
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Зміни миттєво збережуться та оновлять каталог
            </p>

            <form onSubmit={handleSaveTourAdmin} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Назва туру
                </label>
                <input
                  type="text"
                  required
                  placeholder="Наприклад: Сонячна Греція та острів Санторіні"
                  value={tourForm.title}
                  onChange={(e) => setTourForm({ ...tourForm, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Країна / Напрямок
                </label>
                <input
                  type="text"
                  required
                  placeholder="Греція"
                  value={tourForm.country}
                  onChange={(e) => setTourForm({ ...tourForm, country: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Категорія
                </label>
                <select
                  value={tourForm.category}
                  onChange={(e) => setTourForm({ ...tourForm, category: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                >
                  {CATEGORIES.filter((c) => c.name !== 'Всі').map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Ціна за особу (USD $)
                </label>
                <input
                  type="number"
                  min={100}
                  step="any"
                  required
                  value={tourForm.price}
                  onChange={(e) => setTourForm({ ...tourForm, price: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Тривалість (днів)
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  required
                  value={tourForm.durationDays}
                  onChange={(e) => setTourForm({ ...tourForm, durationDays: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Транспорт
                </label>
                <input
                  type="text"
                  required
                  value={tourForm.transport}
                  onChange={(e) => setTourForm({ ...tourForm, transport: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Харчування
                </label>
                <input
                  type="text"
                  required
                  value={tourForm.meals}
                  onChange={(e) => setTourForm({ ...tourForm, meals: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Посилання на фото туру (URL)
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={tourForm.imageUrl}
                  onChange={(e) => setTourForm({ ...tourForm, imageUrl: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Опис програми туру
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Опишіть головні локації, готель та переваги подорожі..."
                  value={tourForm.description}
                  onChange={(e) => setTourForm({ ...tourForm, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setTourEditorOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-600"
                >
                  Скасувати
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold shadow-md"
                >
                  {editingTourId ? 'Зберегти зміни' : 'Опублікувати тур'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= AUTH MODAL (LOGIN / REGISTER + REFERRAL) ================= */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-7 shadow-2xl relative my-8">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-teal-600 text-white flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900">
                  {authMode === 'login' ? 'Вхід у VOYA' : 'Новий акаунт VOYA'}
                </h2>
                <p className="text-xs text-slate-500">
                  {authMode === 'login'
                    ? 'Увійдіть у кабінет мандрівника'
                    : 'Реєстрація зі збереженням +500 миль'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-2xl mb-5">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError('');
                }}
                className={`py-2 rounded-xl text-xs font-bold transition ${
                  authMode === 'login' ? 'bg-white text-teal-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                Вхід
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setAuthError('');
                }}
                className={`py-2 rounded-xl text-xs font-bold transition ${
                  authMode === 'register' ? 'bg-white text-teal-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                Реєстрація
              </button>
            </div>

            {authError && (
              <div className="mb-4 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} autoComplete="off" className="space-y-3.5">
              {authMode === 'register' && (
                <>
                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <AvatarBadge user={authForm} size="md" />
                    <div className="flex-1">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-teal-500 text-xs font-bold text-slate-700 cursor-pointer">
                        <ImageIcon className="w-3.5 h-3.5 text-teal-600" />
                        Додати фото акаунту
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleAuthFileUpload(e, 'auth')}
                          className="hidden"
                        />
                      </label>
                      <p className="text-[11px] text-slate-400 mt-1">Необовʼязково (JPG/PNG до 1 МБ)</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                      Ім'я та прізвище
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Наприклад: Олена Коваленко"
                      value={authForm.name}
                      onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-600"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Електронна пошта
                </label>
                <input
                  type="email"
                  required
                  autoComplete="off"
                  placeholder="name@example.com"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-600"
                />
              </div>

              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Номер телефону (10–12 цифр)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+380 (67) 123-45-67"
                    value={authForm.phone}
                    onChange={(e) =>
                      setAuthForm({ ...authForm, phone: formatPhoneInput(e.target.value) })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-600"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Введено цифр: {authForm.phone.replace(/\D/g, '').length} (потрібно 10–12)
                  </p>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Пароль
                </label>
                <input
                  type="password"
                  required
                  autoComplete="new-password"
                  placeholder="Мінімум 6 символів"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-600"
                />
              </div>

              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Реферальний код друга (необовʼязково)
                  </label>
                  <input
                    type="text"
                    placeholder="Наприклад: VOYA-OLENA26 (+500 миль)"
                    value={authForm.referralCode}
                    onChange={(e) => setAuthForm({ ...authForm, referralCode: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm uppercase focus:outline-none focus:border-teal-600"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-bold rounded-2xl shadow-lg shadow-teal-600/20 transition"
              >
                {authLoading
                  ? 'Авторизація...'
                  : authMode === 'login'
                  ? 'Увійти в кабінет'
                  : 'Створити акаунт'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ================= TOUR DETAILS & BOOKING MODAL ================= */}
      {selectedTour && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl my-8">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-8">
                <div className="relative h-60 sm:h-68 rounded-2xl overflow-hidden mb-3">
                  <img
                    src={selectedTour.gallery?.[activeGalleryIdx] || selectedTour.imageUrl}
                    alt={selectedTour.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-white text-xs font-bold">
                    {selectedTour.category}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => toggleWatchTour(selectedTour, e)}
                    className={`absolute top-3 right-3 px-3 py-1.5 rounded-full backdrop-blur-md text-xs font-bold flex items-center gap-1.5 transition ${
                      watchedTourIds.includes(selectedTour.id)
                        ? 'bg-teal-600 text-white'
                        : 'bg-white/90 text-slate-800 hover:bg-white'
                    }`}
                  >
                    <Bell className="w-3.5 h-3.5" />
                    {watchedTourIds.includes(selectedTour.id)
                      ? 'Сповіщення увімкнено'
                      : 'Стежити за ціною'}
                  </button>
                  <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {selectedTour.rating} ({selectedTour.reviewsCount} відгуків)
                  </span>
                </div>

                {selectedTour.gallery && selectedTour.gallery.length > 1 && (
                  <div className="flex gap-2 mb-4">
                    {selectedTour.gallery.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveGalleryIdx(idx)}
                        className={`h-14 w-20 rounded-xl overflow-hidden border-2 transition ${
                          activeGalleryIdx === idx
                            ? 'border-teal-600 scale-105'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase">
                  <MapPin className="w-3.5 h-3.5" />
                  {selectedTour.country} • {selectedTour.durationDays} днів
                </div>
                <h2 className="text-2xl font-black text-slate-900 mt-1 mb-4">
                  {selectedTour.title}
                </h2>

                <div className="flex gap-1.5 bg-slate-100 p-1 rounded-2xl mb-4">
                  {[
                    { id: 'overview', label: 'Опис туру' },
                    { id: 'itinerary', label: 'Програма по днях' },
                    {
                      id: 'reviews',
                      label: `Відгуки (${(tourReviews[selectedTour.id] || []).length})`
                    }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setModalContentTab(t.id)}
                      className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition ${
                        modalContentTab === t.id
                          ? 'bg-white text-teal-700 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {modalContentTab === 'overview' && (
                  <div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {selectedTour.description}
                    </p>
                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase text-slate-400">
                        Включено у програму:
                      </div>
                      {(selectedTour.highlights || ['Трансфер включено', 'Підтримка 24/7']).map(
                        (h, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                            <span>{h}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

                {modalContentTab === 'itinerary' && (
                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {getTourItinerary(selectedTour).map((step, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70"
                      >
                        <div className="text-xs font-black text-teal-700 uppercase">
                          {step.day} — {step.title}
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{step.desc}</p>
                      </div>
                    ))}
                  </div>
                )}

                {modalContentTab === 'reviews' && (
                  <div className="space-y-4">
                    <form onSubmit={handleAddTextReview} className="flex gap-2">
                      <input
                        type="text"
                        value={newReviewText}
                        onChange={(e) => setNewReviewText(e.target.value)}
                        placeholder="Поділіться враженнями про цей маршрут..."
                        className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-teal-500"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition shrink-0"
                      >
                        Надіслати
                      </button>
                    </form>

                    <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                      {(tourReviews[selectedTour.id] || []).length === 0 ? (
                        <p className="text-xs text-slate-400 text-center py-4">
                          Поки немає текстових відгуків. Будьте першим!
                        </p>
                      ) : (
                        (tourReviews[selectedTour.id] || []).map((rev) => (
                          <div
                            key={rev.id}
                            className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs"
                          >
                            <div className="flex justify-between items-center font-bold text-slate-900">
                              <span className="flex items-center gap-1.5">
                                <MessageSquare className="w-3.5 h-3.5 text-teal-600" />
                                {rev.author}
                              </span>
                              <span className="text-amber-500">
                                {'★'.repeat(rev.rating)} •{' '}
                                <span className="text-slate-400 font-normal">{rev.date}</span>
                              </span>
                            </div>
                            <p className="text-slate-600 mt-1 leading-relaxed">{rev.text}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-500">
                    {userRatings[selectedTour.id]
                      ? `Ваша оцінка: ${userRatings[selectedTour.id]} ★`
                      : 'Оцініть цей маршрут:'}
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const activeStar = (userRatings[selectedTour.id] || 0) >= star;
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => handleRateTour(selectedTour.id, star)}
                          className="p-1.5 rounded-lg bg-slate-50 hover:bg-amber-50 transition"
                          title={`Оцінити на ${star}`}
                        >
                          <Star
                            className={`w-4 h-4 ${
                              activeStar
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300 hover:text-amber-400'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <span className="text-xs text-slate-400">Вартість за особу</span>
                      <div className="text-3xl font-black text-slate-900">
                        {formatMoney(selectedTour.price)}
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedTour(null)}
                      className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleConfirmBooking} className="space-y-3.5">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-bold uppercase text-slate-500">
                          Доступна дата вильоту
                        </label>
                        <span
                          className={`text-[11px] font-bold ${
                            selectedDepartureInfo.availableSeats > 2
                              ? 'text-teal-600'
                              : selectedDepartureInfo.availableSeats > 0
                              ? 'text-amber-600'
                              : 'text-rose-600'
                          }`}
                        >
                          {selectedDepartureInfo.availableSeats > 0
                            ? `Залишилось місць: ${selectedDepartureInfo.availableSeats} з ${selectedDepartureInfo.totalSeats}`
                            : 'Місць немає (Sold Out)'}
                        </span>
                      </div>
                      <select
                        value={bookingForm.startDate}
                        onChange={(e) =>
                          setBookingForm({
                            ...bookingForm,
                            startDate: e.target.value,
                            guests: 1
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold"
                      >
                        {selectedDepartureInfo.departures.map((dep) => (
                          <option key={dep.date} value={dep.date}>
                            {dep.date} (група до {dep.totalSeats} осіб)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                        Кількість мандрівників
                      </label>
                      <select
                        disabled={selectedDepartureInfo.availableSeats === 0}
                        value={bookingForm.guests}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, guests: Number(e.target.value) })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold disabled:opacity-50"
                      >
                        {selectedDepartureInfo.availableSeats === 0 ? (
                          <option value={0}>Немає вільних місць</option>
                        ) : (
                          Array.from(
                            { length: selectedDepartureInfo.availableSeats },
                            (_, i) => i + 1
                          ).map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? 'дорослий' : 'дорослих'}
                            </option>
                          ))
                        )}
                      </select>
                    </div>

                    <label className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={bookingForm.insurance}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, insurance: e.target.checked })
                        }
                        className="mt-0.5 accent-teal-600"
                      />
                      <div className="text-xs">
                        <div className="font-bold text-slate-800">
                          Повне медичне страхування (+{formatMoney(45)}/ос.)
                        </div>
                        <div className="text-slate-500 mt-0.5">
                          Покриття скасування рейсу та медичної допомоги без франшизи
                        </div>
                      </div>
                    </label>

                    <div className="p-3 rounded-2xl bg-white border border-slate-200">
                      <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5 flex items-center gap-1">
                        <Tag className="w-3 h-3 text-teal-600" />
                        Промокод (напр. VOYA10)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Введіть код..."
                          className="flex-1 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold uppercase focus:outline-none focus:border-teal-500"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                        >
                          Застосувати
                        </button>
                      </div>
                      {appliedPromo && (
                        <div className="mt-1.5 flex items-center justify-between text-[11px] text-emerald-600 font-bold">
                          <span>
                            ✓ {appliedPromo.code}: {appliedPromo.description}
                          </span>
                          <button
                            type="button"
                            onClick={() => setAppliedPromo(null)}
                            className="text-rose-500 hover:underline"
                          >
                            Зняти
                          </button>
                        </div>
                      )}
                    </div>

                    {user && (user.bonusMiles || 0) >= 10 && (
                      <label className="flex items-start gap-3 p-3 rounded-2xl bg-amber-50/70 border border-amber-200 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={bookingForm.useMiles}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, useMiles: e.target.checked })
                          }
                          className="mt-0.5 accent-teal-600"
                        />
                        <div className="text-xs">
                          <div className="font-bold text-slate-900 flex items-center gap-1">
                            <Gift className="w-3.5 h-3.5 text-amber-600" />
                            Списати бонусні милі VOYA Club
                          </div>
                          <div className="text-slate-600 mt-0.5">
                            Доступно {user.bonusMiles} миль (знижка до 30%)
                          </div>
                        </div>
                      </label>
                    )}

                    <div className="pt-3 border-t border-slate-200 space-y-1 text-sm">
                      <div className="flex justify-between text-slate-500">
                        <span>
                          Тур ({bookingForm.guests} × {formatMoney(selectedTour.price)})
                        </span>
                        <span>{formatMoney(selectedTour.price * bookingForm.guests)}</span>
                      </div>
                      {bookingForm.insurance && (
                        <div className="flex justify-between text-slate-500">
                          <span>Страхування</span>
                          <span>{formatMoney(45 * bookingForm.guests)}</span>
                        </div>
                      )}
                      {bookingPricing.promoDiscount > 0 && (
                        <div className="flex justify-between text-teal-600 font-semibold">
                          <span>Промокод {appliedPromo?.code}</span>
                          <span>-{formatMoney(bookingPricing.promoDiscount)}</span>
                        </div>
                      )}
                      {bookingPricing.discount > 0 && (
                        <div className="flex justify-between text-emerald-600 font-semibold">
                          <span>Знижка VOYA Miles (-{bookingPricing.milesUsed} миль)</span>
                          <span>-{formatMoney(bookingPricing.discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-lg font-black text-slate-900 pt-1.5">
                        <span>Разом до сплати</span>
                        <span className="text-teal-700">{formatMoney(bookingPricing.total)}</span>
                      </div>
                      {user && (
                        <div className="text-[11px] text-teal-700 font-semibold text-right">
                          +{bookingPricing.earnedMiles} миль ({currentLoyalty.cashbackPercent}%) за цю поїздку
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={selectedDepartureInfo.availableSeats === 0}
                      className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold rounded-2xl shadow-lg shadow-teal-600/25 transition mt-2"
                    >
                      {selectedDepartureInfo.availableSeats === 0
                        ? 'Місць на цю дату немає'
                        : user
                        ? 'Забронювати подорож'
                        : 'Увійти та забронювати'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TourCard({
  tour,
  formatMoney,
  isSaved,
  isWatched,
  isCompared,
  onToggleSave,
  onToggleWatch,
  onToggleCompare,
  onSelect
}) {
  return (
    <div
      onClick={() => onSelect(tour)}
      className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 hover:border-teal-300 shadow-sm hover:shadow-xl transition duration-300 flex flex-col cursor-pointer"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={tour.imageUrl}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-white text-xs font-bold">
          {tour.category}
        </div>
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5">
          <button
            onClick={(e) => onToggleWatch(e, tour)}
            title="Сповіщати про зниження ціни або місця"
            className={`w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center shadow-sm hover:scale-110 transition ${
              isWatched ? 'bg-amber-400 text-slate-950' : 'bg-white/90 text-slate-700'
            }`}
          >
            <Bell className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => onToggleCompare(e, tour.id)}
            title="Додати до порівняння"
            className={`w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center shadow-sm hover:scale-110 transition ${
              isCompared ? 'bg-teal-600 text-white' : 'bg-white/90 text-slate-700'
            }`}
          >
            <Scale className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => onToggleSave(e, tour.id)}
            title="Зберегти маршрут"
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm hover:scale-110 transition"
          >
            <Heart
              className={`w-4 h-4 ${
                isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-700'
              }`}
            />
          </button>
        </div>
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white text-xs font-semibold">
          <span className="px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-xs flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-teal-400" />
            {tour.country}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-xs flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {tour.rating} ({tour.reviewsCount})
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition line-clamp-1">
            {tour.title}
          </h3>
          <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
            {tour.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-4 text-[11px] font-medium text-slate-600">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100">
              <Clock className="w-3 h-3 text-teal-600" />
              {tour.durationDays} днів
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100">
              <Plane className="w-3 h-3 text-teal-600" />
              {tour.transport}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100">
              <Utensils className="w-3 h-3 text-teal-600" />
              {tour.meals.split(' ')[0]}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 mt-5 border-t border-slate-100">
          <div>
            <span className="text-[11px] text-slate-400 block">від</span>
            <span className="text-xl font-black text-slate-900">{formatMoney(tour.price)}</span>
            <span className="text-xs text-slate-400"> / ос.</span>
          </div>
          <span className="px-4 py-2 rounded-xl bg-teal-50 group-hover:bg-teal-600 text-teal-700 group-hover:text-white text-xs font-bold transition">
            Детальніше
          </span>
        </div>
      </div>
    </div>
  );
}