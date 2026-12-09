import React, { useState, useEffect, useMemo } from 'react';
import {
  Compass, Search, MapPin, Calendar, Users, Star, Heart,
  Plane, Ship, Sparkles, ShoppingBag, Camera, Sun, CheckCircle2,
  X, ArrowRight, Award, Ticket, SlidersHorizontal, Phone, Mail,
  Clock, Utensils, ChevronRight, LogOut, UserCheck,
  LogIn, UserPlus, AlertCircle, Plus, Pencil, Trash2, Shield,
  Image as ImageIcon, Upload, Ban, Crown, Gift, FileDown
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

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
    highlights: ['Приватний трансфер з Неаполя', 'Яхтова прогулянка на Капрі', 'Готель 5* з інфініті-басейном']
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
    highlights: ['Проїзний JR Pass включено', 'Екскурсія з україномовним гідом', 'Ніч у традиційному рйокані']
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
    highlights: ['Каюта з балконом на океан', 'Портові збори у вартості', 'Вечірні шоу та SPA на борту']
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
];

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

// --- VALIDATION HELPERS ---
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

// --- VOUCHER GENERATOR ---
function downloadElectronicVoucher(booking, userObj) {
  const voucherHtml = `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
  <title>Ваучер VOYA — ${booking.id}</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f1f5f9; padding: 32px; color: #0f172a; }
    .card { max-width: 720px; margin: 0 auto; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08); border: 1px solid #e2e8f0; }
    .header { background: linear-gradient(135deg, #0d9488, #0f172a); color: #fff; padding: 28px 32px; display: flex; justify-content: space-between; align-items: center; }
    .brand { font-size: 26px; font-weight: 900; letter-spacing: 1px; }
    .sub { font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #99f6e4; }
    .code { background: rgba(255,255,255,0.15); padding: 8px 14px; border-radius: 10px; font-family: monospace; font-size: 15px; font-weight: bold; }
    .body { padding: 32px; }
    .title { font-size: 22px; font-weight: 800; margin: 0 0 6px; }
    .country { color: #0d9488; font-weight: 700; font-size: 14px; margin-bottom: 24px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }
    .box { background: #f8fafc; padding: 14px 18px; border-radius: 12px; border: 1px solid #e2e8f0; }
    .label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 700; margin-bottom: 4px; }
    .val { font-size: 15px; font-weight: 700; color: #0f172a; }
    .total { background: #f0fdfa; border: 1px solid #99f6e4; padding: 18px 22px; border-radius: 14px; display: flex; justify-content: space-between; align-items: center; }
    .footer { background: #f8fafc; padding: 18px 32px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; }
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
      <div class="title">${booking.tourTitle}</div>
      <div class="country">Напрямок: ${booking.country}</div>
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
          <div style="font-size:13px;color:#334155;">Офіційне підтвердження бронювання VOYA Travel</div>
        </div>
        <div style="font-size:24px;font-weight:900;color:#0d9488;">$${Number(booking.totalPrice).toLocaleString()}</div>
      </div>
    </div>
    <div class="footer">
      <span>Підтримка 24/7: +380 (800) 300-88-90</span>
      <span>concierge@voya.travel</span>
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

  // Filters
  const [selectedCategory, setSelectedCategory] = useState('Всі');
  const [selectedRegion, setSelectedRegion] = useState('Всі');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(5000);
  const [sortBy, setSortBy] = useState('popular');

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
    avatarUrl: ''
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

  // User Ratings Map { [tourId]: stars }
  const [userRatings, setUserRatings] = useState(() => {
    try {
      const raw = localStorage.getItem('voya_user_ratings');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [bookings, setBookings] = useState([]);
  const [allBookingsAdmin, setAllBookingsAdmin] = useState([]);
  const [adminTab, setAdminTab] = useState('tours'); // 'tours' | 'bookings'
  const [bookingFilterStatus, setBookingFilterStatus] = useState('Всі');
  const [profileTab, setProfileTab] = useState('bookings');
  const [userBookingFilter, setUserBookingFilter] = useState('Всі'); // 'Всі' | 'Підтверджено' | 'Скасовано'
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

  // Tour Details Modal & Toast
  const [selectedTour, setSelectedTour] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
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

  const currentLoyalty = useMemo(
    () => resolveLoyaltyTier(user?.bonusMiles || 0),
    [user?.bonusMiles]
  );

  const nextLoyalty = useMemo(() => {
    const idx = LOYALTY_TIERS.findIndex((t) => t.name === currentLoyalty.name);
    return idx >= 0 && idx < LOYALTY_TIERS.length - 1 ? LOYALTY_TIERS[idx + 1] : null;
  }, [currentLoyalty]);

  const fetchToursFromBackend = () => {
    fetch(`${API_URL}/tours`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const enriched = data.map((item) => {
            const localMatch = INITIAL_TOURS.find((t) => t.id === item.id);
            return {
              ...localMatch,
              ...item,
              departures: localMatch?.departures || getTourDepartures(item),
              gallery: localMatch?.gallery || [item.imageUrl],
              highlights: localMatch?.highlights || ['Трансфер включено', 'Підтримка 24/7'],
              region: localMatch?.region || 'Європа',
              reviewsCount: localMatch?.reviewsCount || 84
            };
          });
          setTours(enriched);
          setBackendConnected(true);
        }
      })
      .catch(() => setBackendConnected(false));
  };

  const fetchAllAdminBookings = () => {
    fetch(`${API_URL}/bookings`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setAllBookingsAdmin(data);
      })
      .catch(() => {});
  };

  useEffect(() => {
    fetchToursFromBackend();
  }, []);

  // Load saved tours whenever user logs in or out
  useEffect(() => {
    setSavedIds(loadSavedIdsForUser(user));
  }, [user?.email]);

  useEffect(() => {
    if (!user) {
      setBookings([]);
      setAllBookingsAdmin([]);
      localStorage.removeItem('voya_current_user');
      return;
    }
    localStorage.setItem('voya_current_user', JSON.stringify(user));

    fetch(`${API_URL}/bookings?email=${encodeURIComponent(user.email)}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const mapped = data.map((b) => {
            const tour = tours.find((t) => t.id === b.tourId);
            return { ...b, imageUrl: tour?.imageUrl || INITIAL_TOURS[0].imageUrl };
          });
          setBookings(mapped);
        }
      })
      .catch(() => {});

    if (user.role === 'admin' || user.email === 'admin@voya.travel') {
      fetchAllAdminBookings();
    }
  }, [user, tours]);

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setAuthError('');
    setAuthForm({
      name: '',
      email: '',
      password: '',
      phone: '+380 ',
      avatarUrl: ''
    });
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

      const tierInfo = resolveLoyaltyTier(data.bonusMiles || 500);
      setUser({ ...data, tier: data.tier || tierInfo.name });
      setBackendConnected(true);
      setAuthModalOpen(false);
      if (data.role === 'admin' || data.email === 'admin@voya.travel') {
        setActivePage('admin');
        showToast('Вхід виконано як Адміністратор VOYA');
      } else {
        setActivePage('profile');
        showToast(
          authMode === 'register'
            ? `Акаунт створено та збережено! Вітаємо, ${data.name}!`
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

  // --- ADMIN CRUD HANDLERS ---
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

  const handleSaveTourAdmin = async (e) => {
    e.preventDefault();
    const payload = {
      ...tourForm,
      id: editingTourId || 0,
      durationDays: Number(tourForm.durationDays),
      price: Number(tourForm.price),
      rating: Number(tourForm.rating)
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
          gallery: [savedTour.imageUrl],
          highlights: ['Трансфер включено', 'Підтримка VOYA 24/7'],
          region: 'Європа',
          reviewsCount: 12
        };

        setTours((prev) => {
          const exists = prev.some((t) => t.id === enrichedTour.id);
          return exists
            ? prev.map((t) => (t.id === enrichedTour.id ? enrichedTour : t))
            : [...prev, enrichedTour];
        });
        setTourEditorOpen(false);
        showToast(
          editingTourId
            ? `Тур «${savedTour.title}» оновлено!`
            : `Новий тур «${savedTour.title}» додано!`
        );
      }
    } catch {
      showToast('Помилка зʼєднання з сервером при збереженні туру');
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

  // --- TOUR RATING HANDLER ---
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

  const openTourModal = (tour) => {
    const departures = getTourDepartures(tour);
    setSelectedTour(tour);
    setActiveGalleryIdx(0);
    setBookingForm({
      startDate: departures[0].date,
      guests: 1,
      insurance: true,
      useMiles: false
    });
  };

  // Підрахунок вільних місць на обрану дату вильоту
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
          b.status === 'Підтверджено'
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
      return { subtotal: 0, discount: 0, milesUsed: 0, total: 0, earnedMiles: 0 };
    }
    const base = selectedTour.price * bookingForm.guests;
    const ins = bookingForm.insurance ? 45 * bookingForm.guests : 0;
    const subtotal = base + ins;

    const availableDollars = Math.floor((user?.bonusMiles || 0) * 0.1);
    const maxAllowedDiscount = Math.floor(subtotal * 0.3);
    const discount =
      bookingForm.useMiles && user
        ? Math.min(availableDollars, maxAllowedDiscount)
        : 0;
    const milesUsed = discount * 10;
    const total = Math.max(0, subtotal - discount);
    const earnedMiles = Math.round(total * (currentLoyalty.cashbackPercent / 100));

    return { subtotal, discount, milesUsed, total, earnedMiles };
  }, [selectedTour, bookingForm, user, currentLoyalty]);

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

    // Зберігаємо точні милі цього бронювання локально, щоб бекенд їх не затер
    try {
      const milesMeta = JSON.parse(localStorage.getItem('voya_booking_miles') || '{}');
      milesMeta[newBooking.id] = {
        earnedMiles: bookingPricing.earnedMiles,
        milesUsed: bookingPricing.milesUsed
      };
      localStorage.setItem('voya_booking_miles', JSON.stringify(milesMeta));
    } catch {}

    const updatedMiles = Math.max(
      0,
      (user.bonusMiles || 0) - bookingPricing.milesUsed + bookingPricing.earnedMiles
    );
    const updatedTier = resolveLoyaltyTier(updatedMiles).name;
    const updatedUser = { ...user, bonusMiles: updatedMiles, tier: updatedTier };

    setBookings((prev) => [newBooking, ...prev]);
    setAllBookingsAdmin((prev) => [newBooking, ...prev]);
    setUser(updatedUser);
    localStorage.setItem('voya_current_user', JSON.stringify(updatedUser));

    fetch(`${API_URL}/users/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedUser)
    }).catch(() => {});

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

    if (!targetBooking || targetBooking.status === 'Скасовано') return;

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

  const filteredAdminBookings = useMemo(() => {
    if (bookingFilterStatus === 'Всі') return allBookingsAdmin;
    return allBookingsAdmin.filter((b) => b.status === bookingFilterStatus);
  }, [allBookingsAdmin, bookingFilterStatus]);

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
          return a.status === 'Підтверджено' ? -1 : 1;
        }
        return 0;
      });
  }, [bookings, userBookingFilter, userBookingSearch]);

  const userBookingCounts = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === 'Підтверджено').length;
    const cancelled = bookings.filter((b) => b.status === 'Скасовано').length;
    return {
      all: bookings.length,
      confirmed,
      cancelled
    };
  }, [bookings]);

  const isAdmin = user?.role === 'admin' || user?.email === 'admin@voya.travel';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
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
          <div className="flex items-center gap-2.5">
            <span
              className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                backendConnected
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  backendConnected ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              {backendConnected ? 'Online' : 'Offline Mode'}
            </span>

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
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-100 transition"
                >
                  <LogIn className="w-4 h-4" />
                  Увійти
                </button>
                <button
                  onClick={() => openAuthModal('register')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-md shadow-teal-600/20 transition"
                >
                  <UserPlus className="w-4 h-4" />
                  Реєстрація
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
                    isSaved={savedIds.includes(tour.id)}
                    onToggleSave={toggleSaveTour}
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
                    Накопичуйте милі за бронювання, підвищуйте статус до Gold та Platinum, відкривайте доступ до Lounge Key та оплачуйте до 30% вартості наступних турів милями.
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
                  Оберіть ідеальний маршрут за категорією, бюджетом або країною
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
                  <span className="text-teal-700">${maxPrice}</span>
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
                  isSaved={savedIds.includes(tour.id)}
                  onToggleSave={toggleSaveTour}
                  onSelect={openTourModal}
                />
              ))}
            </div>
          </section>
        )}

        {/* ================= PAGE 3: DESTINATIONS ================= */}
        {activePage === 'destinations' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Географія VOYA
              </span>
              <h1 className="text-3xl font-black text-slate-900 mt-1">Напрямки світу</h1>
              <p className="text-slate-600 mt-2">
                Оберіть регіон, щоб переглянути доступні маршрути, круїзи та авторські тури.
              </p>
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
                        {dest.toursCount} пропозицій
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

        {/* ================= PAGE: VOYA CLUB LOYALTY ================= */}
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
                10 миль = $1 знижки. Милі нараховуються автоматично після кожного підтвердженого бронювання та списуються у разі його скасування.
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
                      (знижка до ${Math.floor((user.bonusMiles || 0) * 0.1)})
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
                      Еквівалент знижки ${Math.floor((user.bonusMiles || 0) * 0.1)} на наступну подорож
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

                    {/* Фільтри за статусом + пошук */}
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
                                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                                    b.status === 'Підтверджено'
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : 'bg-rose-50 text-rose-700'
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
                                <span className="text-lg font-black text-slate-900">${b.totalPrice}</span>
                              </div>
                              {b.status === 'Підтверджено' && (
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => {
                                      downloadElectronicVoucher(b, user);
                                      showToast(`Електронний ваучер ${b.id} завантажено`);
                                    }}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-teal-50 text-teal-700 hover:bg-teal-600 hover:text-white transition"
                                  >
                                    <FileDown className="w-3.5 h-3.5" />
                                    Ваучер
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
                            isSaved={true}
                            onToggleSave={toggleSaveTour}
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
                      {/* Avatar Editor */}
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

        {/* ================= PAGE 5: ADMIN PANEL ================= */}
        {activePage === 'admin' && isAdmin && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-amber-400 text-xs font-bold mb-2">
                  <Shield className="w-3.5 h-3.5" />
                  Панель керування адміністратора
                </div>
                <h1 className="text-3xl font-black text-slate-900">Управління VOYA</h1>
                <p className="text-sm text-slate-600 mt-1">
                  Керуйте каталогом турів та переглядайте всі бронювання клієнтів у реальному часі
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

            {/* Admin Stats */}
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
                onClick={() => setAdminTab('bookings')}
                className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm cursor-pointer hover:border-teal-300 transition"
              >
                <div className="text-xs font-bold uppercase text-slate-400">Загальна сума замовлень</div>
                <div className="text-3xl font-black text-slate-900 mt-1">
                  $
                  {allBookingsAdmin
                    .filter((b) => b.status !== 'Скасовано')
                    .reduce((acc, b) => acc + (Number(b.totalPrice) || 0), 0)
                    .toLocaleString()}
                </div>
              </div>
            </div>

            {/* Admin Sub-Navigation Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-xs">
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
              </div>

              {adminTab === 'bookings' && (
                <div className="flex items-center gap-2">
                  {['Всі', 'Підтверджено', 'Скасовано'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setBookingFilterStatus(st)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                        bookingFilterStatus === st
                          ? 'bg-teal-600 text-white'
                          : 'bg-white text-slate-600 border border-slate-200 hover:border-teal-400'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* TAB 1: TOURS MANAGEMENT TABLE */}
            {adminTab === 'tours' && (
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="font-black text-slate-900">Каталог турів</h2>
                  <span className="text-xs text-slate-400">Актуальні пропозиції</span>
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
                          <td className="py-4 px-5 font-black text-slate-900">${t.price}</td>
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

            {/* TAB 2: ALL CLIENT BOOKINGS TABLE */}
            {adminTab === 'bookings' && (
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="font-black text-slate-900">Перелік бронювань клієнтів</h2>
                  <span className="text-xs text-slate-400">
                    Показано: {filteredAdminBookings.length} із {allBookingsAdmin.length}
                  </span>
                </div>

                {filteredAdminBookings.length === 0 ? (
                  <div className="p-12 text-center">
                    <Ticket className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="font-bold text-slate-800">Бронювань за обраним фільтром немає</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500 border-b border-slate-100">
                          <th className="py-3.5 px-5">Код</th>
                          <th className="py-3.5 px-5">Клієнт</th>
                          <th className="py-3.5 px-5">Тур та країна</th>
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
                            </td>
                            <td className="py-4 px-5 text-xs text-slate-600">
                              <div className="font-semibold text-slate-800">{b.startDate}</div>
                              <div>
                                {b.guests} ос. {b.insurance ? '• зі страхуванням' : ''}
                              </div>
                            </td>
                            <td className="py-4 px-5 font-black text-slate-900">
                              ${Number(b.totalPrice).toLocaleString()}
                            </td>
                            <td className="py-4 px-5">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-bold ${
                                  b.status === 'Підтверджено'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-rose-50 text-rose-700'
                                }`}
                              >
                                {b.status}
                              </span>
                            </td>
                            <td className="py-4 px-5 text-right">
                              {b.status === 'Підтверджено' ? (
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    onClick={() => downloadElectronicVoucher(b, user)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-teal-50 text-teal-700 hover:bg-teal-600 hover:text-white transition"
                                  >
                                    <FileDown className="w-3.5 h-3.5" />
                                    Ваучер
                                  </button>
                                  <button
                                    onClick={() => handleCancelBooking(b.id)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
                                  >
                                    <Ban className="w-3.5 h-3.5" />
                                    Скасувати
                                  </button>
                                </div>
                              ) : (
                                <span className="text-xs text-slate-400">—</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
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
                  Ціна за особу ($)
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

      {/* ================= AUTH MODAL (LOGIN / REGISTER) ================= */}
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
          <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl my-8">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-8">
                <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden mb-3">
                  <img
                    src={selectedTour.gallery?.[activeGalleryIdx] || selectedTour.imageUrl}
                    alt={selectedTour.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-white text-xs font-bold">
                    {selectedTour.category}
                  </span>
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
                <h2 className="text-2xl font-black text-slate-900 mt-1 mb-3">
                  {selectedTour.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {selectedTour.description}
                </p>

                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase text-slate-400">Включено у програму:</div>
                  {(selectedTour.highlights || ['Трансфер включено', 'Підтримка 24/7']).map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* User Rating Box */}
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
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <span className="text-xs text-slate-400">Вартість за особу</span>
                      <div className="text-3xl font-black text-slate-900">${selectedTour.price}</div>
                    </div>
                    <button
                      onClick={() => setSelectedTour(null)}
                      className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleConfirmBooking} className="space-y-4">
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

                    <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 cursor-pointer">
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
                          Повне медичне страхування (+$45/ос.)
                        </div>
                        <div className="text-slate-500 mt-0.5">
                          Покриття скасування рейсу та медичної допомоги без франшизи
                        </div>
                      </div>
                    </label>

                    {user && (user.bonusMiles || 0) >= 10 && (
                      <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 cursor-pointer">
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
                            Доступно {user.bonusMiles} миль (знижка до 30% від туру)
                          </div>
                        </div>
                      </label>
                    )}

                    <div className="pt-4 border-t border-slate-200 space-y-1.5 text-sm">
                      <div className="flex justify-between text-slate-500">
                        <span>
                          Тур ({bookingForm.guests} × ${selectedTour.price})
                        </span>
                        <span>${selectedTour.price * bookingForm.guests}</span>
                      </div>
                      {bookingForm.insurance && (
                        <div className="flex justify-between text-slate-500">
                          <span>Страхування</span>
                          <span>${45 * bookingForm.guests}</span>
                        </div>
                      )}
                      {bookingPricing.discount > 0 && (
                        <div className="flex justify-between text-emerald-600 font-semibold">
                          <span>Знижка VOYA Miles (-{bookingPricing.milesUsed} миль)</span>
                          <span>-${bookingPricing.discount}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-lg font-black text-slate-900 pt-2">
                        <span>Разом до сплати</span>
                        <span className="text-teal-700">${bookingPricing.total}</span>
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

function TourCard({ tour, isSaved, onToggleSave, onSelect }) {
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
        <button
          onClick={(e) => onToggleSave(e, tour.id)}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm hover:scale-110 transition"
        >
          <Heart
            className={`w-4 h-4 ${
              isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-700'
            }`}
          />
        </button>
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
            <span className="text-xl font-black text-slate-900">${tour.price}</span>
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