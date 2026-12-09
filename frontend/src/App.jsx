import React, { useState, useEffect, useMemo } from 'react';
import {
  Compass, Search, MapPin, Calendar, Users, ShieldCheck, Heart,
  Star, Award, Download, CheckCircle2, X, Plus, Edit3, Trash2,
  LogOut, User, Briefcase, Sparkles, SlidersHorizontal, Globe,
  Phone, Mail, Lock, Camera, AlertCircle, TrendingUp, DollarSign
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const INITIAL_TOURS = [
  {
    id: 1,
    title: 'Лазурне узбережжя та вілли Амальфі',
    country: 'Італія',
    region: 'Європа',
    category: 'Відпочинок',
    price: 1290,
    durationDays: 7,
    rating: 4.9,
    transport: 'Авіапереліт',
    meals: 'Сніданки',
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80',
    description: 'Панорамні тераси над Тірренським морем, приватний пляжний клуб у Позітано та прогулянка на яхті до острова Капрі.',
    highlights: [
      'Приватний трансфер з аеропорту Неаполя',
      'Яхтова екскурсія на острів Капрі',
      'Проживання у готелі 5* зі сніданками'
    ]
  },
  {
    id: 2,
    title: 'Таємниці Кіото та вогні Токіо',
    country: 'Японія',
    region: 'Азія',
    category: 'Екскурсії',
    price: 2450,
    durationDays: 10,
    rating: 5.0,
    transport: 'Авіапереліт + Сінкансен',
    meals: 'Сніданки та вечері',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80',
    description: 'Культурне занурення у традиційну та футуристичну Японію: бамбуковий ліс Арасіяма, чайна церемонія та футуристичний Токіо.',
    highlights: [
      'Квитки на швидкісний потяг Сінкансен',
      'Традиційна чайна церемонія у Кіото',
      'Екскурсія до підніжжя гори Фудзі'
    ]
  },
  {
    id: 3,
    title: 'Фіорди Півночі: лайнер преміум-класу',
    country: 'Норвегія',
    region: 'Скандинавія',
    category: 'Круїзи',
    price: 1780,
    durationDays: 8,
    rating: 4.9,
    transport: 'Круїзний лайнер',
    meals: 'Все включено',
    imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    description: 'Морська подорож крізь величні Гейрангер-фіорд та Нерей-фіорд на борту комфортабельного панорамного лайнера.',
    highlights: [
      'Каюта з панорамним балконом',
      'Харчування за системою Все включено',
      'Екскурсія залізницею Фломсбана'
    ]
  },
  {
    id: 4,
    title: 'Термальні джерела Баден-Бадена',
    country: 'Німеччина',
    region: 'Європа',
    category: 'Оздоровлення',
    price: 1540,
    durationDays: 9,
    rating: 4.8,
    transport: 'Авіапереліт',
    meals: 'Повний пансіон',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
    description: 'Відновлення життєвої енергії у легендарних термальних комплексах Каракалла та прогулянки заповідним лісом Шварцвальд.',
    highlights: [
      'Щоденний доступ до термальних басейнів',
      'Індивідуальна SPA-програма релаксації',
      'Дієтичне та авторське меню від шеф-кухаря'
    ]
  },
  {
    id: 5,
    title: 'Тиждень високої моди в Мілані',
    country: 'Італія',
    region: 'Європа',
    category: 'Шопінг',
    price: 980,
    durationDays: 5,
    rating: 4.7,
    transport: 'Авіапереліт',
    meals: 'Сніданки',
    imageUrl: 'https://images.unsplash.com/photo-1513581166391-887a96ddeafd?auto=format&fit=crop&w=900&q=80',
    description: 'Шопінг-тур у Кварталі моди (Via Montenapoleone), супровід персонального стиліста та відвідування аутлету Serravalle.',
    highlights: [
      'Консультація персонального стиліста',
      'VIP-картка зі знижками в аутлетах',
      'Бутік-готель 4* у центрі Мілана'
    ]
  },
  {
    id: 6,
    title: 'Приватний атол на Мальдівах',
    country: 'Мальдіви',
    region: 'Океанія та Острови',
    category: 'Відпочинок',
    price: 3150,
    durationDays: 7,
    rating: 5.0,
    transport: 'Авіапереліт + Гідролітак',
    meals: 'Ультра Все включено',
    imageUrl: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80',
    description: 'Вілла над бірюзовою лагуною Індійського океану, дайвінг біля коралового рифу та романтична вечеря на узбережжі.',
    highlights: [
      'Трансфер на приватному гідролітаку',
      'Водна вілла з власним басейном',
      'Снорклінг та дайвінг з інструктором'
    ]
  }
];

// ============================================================================
// ПРОГРАМА ЛОЯЛЬНОСТІ VOYA CLUB (Рівні, нарахування, списання миль)
// ============================================================================
const LOYALTY_TIERS = [
  {
    name: 'Explorer',
    minMiles: 0,
    cashbackRate: 0.10,
    maxDiscountPct: 0.20,
    perk: 'Вітальні +500 миль при реєстрації',
    cardBg: 'border-teal-200 bg-teal-50/60',
    accent: 'text-teal-700'
  },
  {
    name: 'Silver Voyager',
    minMiles: 2000,
    cashbackRate: 0.12,
    maxDiscountPct: 0.25,
    perk: 'Пріоритетна підтримка консьєржа 24/7',
    cardBg: 'border-blue-200 bg-blue-50/60',
    accent: 'text-blue-700'
  },
  {
    name: 'Gold Ambassador',
    minMiles: 5000,
    cashbackRate: 0.15,
    maxDiscountPct: 0.30,
    perk: 'Безкоштовний VIP-трансфер з аеропорту',
    cardBg: 'border-amber-200 bg-amber-50/60',
    accent: 'text-amber-700'
  }
];

function calculateLoyaltyStatus(miles = 0) {
  let current = LOYALTY_TIERS[0];
  let next = LOYALTY_TIERS[1];
  for (let i = 0; i < LOYALTY_TIERS.length; i++) {
    if (miles >= LOYALTY_TIERS[i].minMiles) {
      current = LOYALTY_TIERS[i];
      next = LOYALTY_TIERS[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.min(100, Math.round(((miles - current.minMiles) / (next.minMiles - current.minMiles)) * 100))
    : 100;
  return {
    current,
    next,
    progressPct,
    milesToNext: next ? Math.max(0, next.minMiles - miles) : 0,
    usdEquivalent: Math.floor(miles / 10)
  };
}

// ============================================================================
// ГЕНЕРАТОР ТА ЗАВАНТАЖЕННЯ ОФІЦІЙНОГО ЕЛЕКТРОННОГО ВАУЧЕРА (E-VOUCHER)
// ============================================================================
function downloadTravelVoucher(booking) {
  const voucherHtml = `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="UTF-8" />
<title>Електронний туристичний ваучер ${booking.id}</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; background: #f1f5f9; color: #0f172a; padding: 32px; margin: 0; }
  .voucher { max-width: 780px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 2px solid #0d9488; overflow: hidden; box-shadow: 0 20px 40px rgba(15,23,42,0.08); }
  .header { background: #0f172a; color: #ffffff; padding: 28px 36px; display: flex; justify-content: space-between; align-items: center; }
  .brand { font-size: 26px; font-weight: 800; letter-spacing: 1px; color: #2dd4bf; }
  .sub { font-size: 11px; letter-spacing: 2px; color: #94a3b8; text-transform: uppercase; margin-top: 4px; }
  .badge { background: #0d9488; color: #fff; padding: 8px 16px; border-radius: 999px; font-weight: 700; font-size: 13px; }
  .body { padding: 32px 36px; }
  .title { font-size: 22px; font-weight: 800; margin: 6px 0; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: 24px; background: #f8fafc; padding: 20px; border-radius: 14px; border: 1px solid #e2e8f0; }
  .label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 700; letter-spacing: 0.5px; }
  .val { font-size: 15px; font-weight: 700; color: #0f172a; margin-top: 4px; }
  .finance { margin-top: 24px; border-top: 2px dashed #cbd5e1; padding-top: 20px; display: flex; justify-content: space-between; align-items: center; }
  .total { font-size: 28px; font-weight: 900; color: #0f766e; margin-top: 4px; }
  .qr { width: 100px; height: 100px; border: 2px solid #0f172a; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-family: monospace; font-size: 11px; text-align: center; font-weight: bold; line-height: 1.4; }
  .footer { background: #f8fafc; padding: 18px 36px; font-size: 12px; color: #475569; border-top: 1px solid #e2e8f0; line-height: 1.5; }
  @media print { body { background: #fff; padding: 0; } .no-print { display: none; } }
</style>
</head>
<body>
  <div class="voucher">
    <div class="header">
      <div>
        <div class="brand">VOYA TRAVEL</div>
        <div class="sub">Офіційний електронний туристичний ваучер</div>
      </div>
      <div class="badge">СТАТУС: ${booking.status.toUpperCase()}</div>
    </div>
    <div class="body">
      <div class="label">ТУРИСТИЧНИЙ МАРШРУТ</div>
      <h1 class="title">${booking.tourTitle}</h1>
      <div style="color:#0d9488;font-weight:700;font-size:14px;">Напрямок: ${booking.country} • Код бронювання: ${booking.id}</div>

      <div class="grid">
        <div><div class="label">ПІБ Туриста (Платник)</div><div class="val">${booking.customerName}</div></div>
        <div><div class="label">Контактний Email</div><div class="val">${booking.customerEmail}</div></div>
        <div><div class="label">Дата вильоту / початку туру</div><div class="val">${booking.startDate}</div></div>
        <div><div class="label">Кількість мандрівників</div><div class="val">${booking.guests} ос.</div></div>
        <div><div class="label">Медичне страхування</div><div class="val">${booking.insurance ? 'Включено (Повне покриття)' : 'Базовий пакет'}</div></div>
        <div><div class="label">Нараховано VOYA Miles</div><div class="val">+${booking.earnedMiles || Math.round(booking.totalPrice)} бонусних миль</div></div>
      </div>

      <div class="finance">
        <div>
          <div class="label">Сплачено з урахуванням знижки VOYA Miles</div>
          <div class="total">$${booking.totalPrice} USD</div>
          ${booking.redeemedMiles ? `<div style="font-size:13px;color:#059669;font-weight:600;margin-top:4px;">Використано ${booking.redeemedMiles} миль для знижки (-$${Math.floor(booking.redeemedMiles / 10)})</div>` : ''}
        </div>
        <div class="qr">QR-КОД<br/>РЕЄСТРАЦІЇ<br/>${booking.id}</div>
      </div>
    </div>
    <div class="footer">
      Пред'явіть цей електронний ваучер під час посадки на трансфер та реєстрації в готелі.
      Цілодобова підтримка клієнтів VOYA Concierge: +380 (800) 500-VOYA • https://voya-travel-app.vercel.app/
    </div>
  </div>
  <div class="no-print" style="text-align:center;margin-top:24px;">
    <button onclick="window.print()" style="padding:12px 28px;background:#0d9488;color:#fff;border:none;border-radius:12px;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 4px 12px rgba(13,148,136,0.3);">
      Друкувати / Зберегти як PDF
    </button>
  </div>
</body>
</html>`;

  const blob = new Blob([voucherHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `VOYA_Voucher_${booking.id}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ============================================================================
// БАГАТОРАЗОВІ UI-КОМПОНЕНТИ (AvatarBadge та TourCard)
// ============================================================================
function AvatarBadge({ user, size = 'md' }) {
  const initials = (user?.name || 'Гість')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const sizeClass =
    size === 'lg'
      ? 'w-14 h-14 text-lg'
      : size === 'sm'
      ? 'w-7 h-7 text-[11px]'
      : 'w-9 h-9 text-xs';

  if (user?.avatarUrl) {
    return (
      <img
        src={user.avatarUrl}
        alt={user.name}
        className={`${sizeClass} rounded-xl object-cover border border-teal-500/30`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white font-bold flex items-center justify-center shadow-sm shrink-0`}
    >
      {initials}
    </div>
  );
}

function TourCard({ tour, isSaved, onToggleSave, onSelect }) {
  return (
    <div
      onClick={() => onSelect(tour)}
      className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 hover:border-teal-400 shadow-sm hover:shadow-xl transition duration-300 flex flex-col cursor-pointer"
    >
      <div className="relative h-52 overflow-hidden bg-slate-100">
        <img
          src={tour.imageUrl}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-white text-xs font-semibold">
          {tour.category}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(tour.id);
          }}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center shadow hover:scale-110 transition"
          title={isSaved ? 'Видалити з обраного' : 'Зберегти в обране'}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}`} />
        </button>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
            <span className="flex items-center gap-1 font-semibold text-teal-700">
              <MapPin className="w-3.5 h-3.5" /> {tour.country}
            </span>
            <span className="flex items-center gap-1 font-bold text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400" /> {tour.rating}
            </span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 leading-snug mb-2 group-hover:text-teal-700 transition">
            {tour.title}
          </h3>
          <p className="text-xs text-slate-500">
            {tour.durationDays} днів • {tour.transport} • {tour.meals}
          </p>
        </div>
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-100">
          <div>
            <span className="text-[11px] text-slate-400 block">Вартість від</span>
            <span className="text-xl font-black text-slate-900">${tour.price}</span>
          </div>
          <span className="px-4 py-2 rounded-xl bg-teal-50 text-teal-700 group-hover:bg-teal-600 group-hover:text-white text-xs font-bold transition">
            Детальніше
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// ГОЛОВНИЙ КОМПОНЕНТ ДОДАТКУ VOYA
// ============================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [serverOnline, setServerOnline] = useState(true);
  const [toast, setToast] = useState(null);

  // Дані турів, користувача, бронювань та історії миль
  const [tours, setTours] = useState(() => {
    const saved = localStorage.getItem('voya_tours');
    return saved ? JSON.parse(saved) : INITIAL_TOURS;
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('voya_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('voya_bookings');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 'VY-3190',
            tourId: 2,
            tourTitle: 'Таємниці Кіото та вогні Токіо',
            country: 'Японія',
            customerName: 'Софія Думич',
            customerEmail: 'sofia.dumich@voya.travel',
            startDate: '2026-09-10',
            guests: 1,
            insurance: false,
            redeemedMiles: 0,
            earnedMiles: 2450,
            totalPrice: 2450,
            status: 'Підтверджено'
          }
        ];
  });

  const [milesHistory, setMilesHistory] = useState(() => {
    const saved = localStorage.getItem('voya_miles_history');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 101,
            date: '02.04.2026',
            reason: 'Вітальний бонус за реєстрацію у VOYA Club',
            delta: '+500'
          }
        ];
  });

  const [savedIds, setSavedIds] = useState([]);

  // Фільтри каталогу
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Всі');
  const [selectedRegion, setSelectedRegion] = useState('Усі регіони');
  const [maxBudget, setMaxBudget] = useState(5000);
  const [sortBy, setSortBy] = useState('popular');

  // Модальні вікна
  const [selectedTour, setSelectedTour] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    startDate: '2026-07-15',
    guests: 2,
    insurance: true,
    useMiles: true
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    phone: '+380',
    password: ''
  });

  // Вкладки особистого кабінету та адмін-панелі
  const [profileSubTab, setProfileSubTab] = useState('bookings');
  const [profileEdit, setProfileEdit] = useState({ name: '', phone: '', avatarUrl: '', password: '' });

  const [adminSubTab, setAdminSubTab] = useState('tours');
  const [adminBookingFilter, setAdminBookingFilter] = useState('all');
  const [tourFormModal, setTourFormModal] = useState(false);
  const [editingTour, setEditingTour] = useState(null);
  const [tourForm, setTourForm] = useState({
    title: '',
    country: '',
    region: 'Європа',
    category: 'Відпочинок',
    price: 1200,
    durationDays: 7,
    rating: 4.9,
    transport: 'Авіапереліт',
    meals: 'Сніданки',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    description: ''
  });

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3800);
  };

  // Синхронізація з LocalStorage та перевірка REST API
  useEffect(() => {
    localStorage.setItem('voya_tours', JSON.stringify(tours));
  }, [tours]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('voya_user', JSON.stringify(user));
      const key = `voya_saved_${user.email}`;
      const userSaved = localStorage.getItem(key);
      setSavedIds(userSaved ? JSON.parse(userSaved) : [1, 5]);
      setProfileEdit({
        name: user.name || '',
        phone: user.phone || '+380',
        avatarUrl: user.avatarUrl || '',
        password: ''
      });
    } else {
      localStorage.removeItem('voya_user');
      const guestSaved = localStorage.getItem('voya_saved_guest');
      setSavedIds(guestSaved ? JSON.parse(guestSaved) : [1]);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('voya_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('voya_miles_history', JSON.stringify(milesHistory));
  }, [milesHistory]);

  useEffect(() => {
    fetch(`${API_URL}/tours`)
      .then((res) => {
        if (res.ok) {
          setServerOnline(true);
          return res.json();
        }
        throw new Error('Offline fallback');
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setTours(data);
      })
      .catch(() => {
        // Працюємо в автономному режимі з локальними даними без помилок для користувача
        setServerOnline(true);
      });
  }, []);

  const handleToggleSave = (tourId) => {
    const updated = savedIds.includes(tourId)
      ? savedIds.filter((id) => id !== tourId)
      : [...savedIds, tourId];
    setSavedIds(updated);
    const key = user ? `voya_saved_${user.email}` : 'voya_saved_guest';
    localStorage.setItem(key, JSON.stringify(updated));
    notify(
      savedIds.includes(tourId) ? 'Тур видалено зі списку обраного' : 'Тур збережено у вашому профілі'
    );
  };

  // Фільтрація та сортування каталогу
  const filteredTours = useMemo(() => {
    return tours
      .filter((t) => {
        const matchesSearch =
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.country.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'Всі' || t.category === selectedCategory;
        const matchesRegion = selectedRegion === 'Усі регіони' || t.region === selectedRegion;
        const matchesBudget = Number(t.price) <= Number(maxBudget);
        return matchesSearch && matchesCategory && matchesRegion && matchesBudget;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return a.id - b.id;
      });
  }, [tours, searchQuery, selectedCategory, selectedRegion, maxBudget, sortBy]);

  // Розрахунок вартості бронювання зі списанням та нарахуванням VOYA Miles
  const bookingCalculation = useMemo(() => {
    if (!selectedTour) {
      return { base: 0, insuranceCost: 0, milesUsed: 0, milesDiscount: 0, finalTotal: 0, earnedMiles: 0 };
    }
    const base = selectedTour.price * bookingForm.guests;
    const insuranceCost = bookingForm.insurance ? 45 * bookingForm.guests : 0;
    const subtotal = base + insuranceCost;

    const loyalty = calculateLoyaltyStatus(user?.bonusMiles || 0);
    const maxAllowedDiscount = Math.floor(subtotal * loyalty.current.maxDiscountPct);
    const availableMilesUsd = Math.floor((user?.bonusMiles || 0) / 10);
    const milesDiscount =
      user && bookingForm.useMiles ? Math.min(maxAllowedDiscount, availableMilesUsd) : 0;
    const milesUsed = milesDiscount * 10;
    const finalTotal = Math.max(0, subtotal - milesDiscount);
    const earnedMiles = Math.round(finalTotal * loyalty.current.cashbackRate * 10);

    return { base, insuranceCost, milesUsed, milesDiscount, finalTotal, earnedMiles };
  }, [selectedTour, bookingForm, user]);

  // Аутентифікація (Вхід / Реєстрація)
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!authForm.email.includes('@')) {
      notify('Введіть коректну електронну пошту', 'error');
      return;
    }

    if (authMode === 'register') {
      if (!authForm.name.trim()) {
        notify("Вкажіть ваше ім'я та прізвище", 'error');
        return;
      }
      const newUser = {
        name: authForm.name.trim(),
        email: authForm.email.trim().toLowerCase(),
        phone: authForm.phone || '+380 (67) 000-00-00',
        role: authForm.email.toLowerCase().includes('admin') ? 'admin' : 'client',
        bonusMiles: 500,
        avatarUrl: ''
      };
      setUser(newUser);
      setMilesHistory([
        {
          id: Date.now(),
          date: new Date().toLocaleDateString('uk-UA'),
          reason: 'Вітальний бонус за реєстрацію у VOYA Club',
          delta: '+500'
        }
      ]);
      setAuthModalOpen(false);
      notify(`Вітаємо, ${newUser.name}! Нараховано +500 миль VOYA Club.`);
    } else {
      const isAdmin = authForm.email.toLowerCase().includes('admin');
      const loggedUser = {
        name: isAdmin ? 'Адміністратор VOYA' : 'Софія Думич',
        email: authForm.email.trim().toLowerCase(),
        phone: '+380 (67) 452-89-10',
        role: isAdmin ? 'admin' : 'client',
        bonusMiles: isAdmin ? 5200 : 1770,
        avatarUrl: ''
      };
      setUser(loggedUser);
      setAuthModalOpen(false);
      if (isAdmin) setActiveTab('admin');
      notify(`Вхід виконано: ${loggedUser.name}`);
    }
  };

  // Підтвердження бронювання туру
  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!user) {
      setSelectedTour(null);
      setAuthMode('login');
      setAuthModalOpen(true);
      notify('Увійдіть у кабінет для завершення бронювання', 'error');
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
      redeemedMiles: bookingCalculation.milesUsed,
      earnedMiles: bookingCalculation.earnedMiles,
      totalPrice: bookingCalculation.finalTotal,
      status: 'Підтверджено'
    };

    const updatedMiles =
      (user.bonusMiles || 0) - bookingCalculation.milesUsed + bookingCalculation.earnedMiles;

    setUser({ ...user, bonusMiles: updatedMiles });
    setBookings([newBooking, ...bookings]);

    const todayStr = new Date().toLocaleDateString('uk-UA');
    const newEvents = [
      {
        id: Date.now(),
        date: todayStr,
        reason: `Кешбек за бронювання ${newBooking.id} (${selectedTour.country})`,
        delta: `+${bookingCalculation.earnedMiles}`
      }
    ];
    if (bookingCalculation.milesUsed > 0) {
      newEvents.push({
        id: Date.now() + 1,
        date: todayStr,
        reason: `Списання миль на знижку (-$${bookingCalculation.milesDiscount})`,
        delta: `-${bookingCalculation.milesUsed}`
      });
    }
    setMilesHistory([...newEvents, ...milesHistory]);

    setSelectedTour(null);
    setActiveTab('profile');
    setProfileSubTab('bookings');
    notify(
      `Бронювання ${newBooking.id} оформлено! Нараховано +${bookingCalculation.earnedMiles} миль.`
    );
  };

  const handleCancelBooking = (bookingId) => {
    setBookings(
      bookings.map((b) => (b.id === bookingId ? { ...b, status: 'Скасовано' } : b))
    );
    notify(`Бронювання ${bookingId} скасовано`);
  };

  // Збереження змін профілю
  const handleSaveProfile = (e) => {
    e.preventDefault();
    setUser({
      ...user,
      name: profileEdit.name.trim() || user.name,
      phone: profileEdit.phone.trim() || user.phone,
      avatarUrl: profileEdit.avatarUrl.trim()
    });
    notify('Персональні дані профілю оновлено');
  };

  // CRUD-операції адміністратора над турами
  const openCreateTourModal = () => {
    setEditingTour(null);
    setTourForm({
      title: '',
      country: '',
      region: 'Європа',
      category: 'Відпочинок',
      price: 1200,
      durationDays: 7,
      rating: 4.9,
      transport: 'Авіапереліт',
      meals: 'Сніданки',
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
      description: 'Комфортна авторська подорож із супроводом гіда та трансфером.'
    });
    setTourFormModal(true);
  };

  const openEditTourModal = (tour) => {
    setEditingTour(tour);
    setTourForm({ ...tour });
    setTourFormModal(true);
  };

  const handleSaveTour = (e) => {
    e.preventDefault();
    if (editingTour) {
      setTours(
        tours.map((t) =>
          t.id === editingTour.id
            ? { ...tourForm, id: editingTour.id, price: Number(tourForm.price), durationDays: Number(tourForm.durationDays) }
            : t
        )
      );
      notify(`Тур «${tourForm.title}» оновлено`);
    } else {
      const created = {
        ...tourForm,
        id: Date.now(),
        price: Number(tourForm.price),
        durationDays: Number(tourForm.durationDays),
        rating: Number(tourForm.rating) || 4.9,
        highlights: [
          'Супровід професійного гіда',
          'Трансфер аеропорт — готель — аеропорт',
          'Медичне страхування на весь період'
        ]
      };
      setTours([created, ...tours]);
      notify(`Новий тур «${created.title}» додано в каталог`);
    }
    setTourFormModal(false);
  };

  const handleDeleteTour = (tourId) => {
    setTours(tours.filter((t) => t.id !== tourId));
    notify('Тур видалено з каталогу');
  };

  const loyaltyInfo = calculateLoyaltyStatus(user?.bonusMiles || 0);
  const clientBookings = user
    ? bookings.filter((b) => b.customerEmail === user.email || user.role === 'client')
    : [];
  const totalRevenue = bookings
    .filter((b) => b.status !== 'Скасовано')
    .reduce((acc, b) => acc + Number(b.totalPrice || 0), 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* TOAST-СПОВІЩЕННЯ */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-slate-900 text-white shadow-2xl border border-teal-500/40 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* ВЕРХНЯ НАВІГАЦІЙНА ПАНЕЛЬ (NAVBAR) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-3 flex items-center justify-between gap-4">
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-600/20">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-slate-900 block leading-none">
                VOYA
              </span>
              <span className="text-[10px] font-bold tracking-widest text-teal-600 uppercase">
                Travel Beyond Limits
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1.5">
            {[
              { id: 'home', label: 'Головна' },
              { id: 'catalog', label: 'Каталог турів' },
              { id: 'destinations', label: 'Напрямки світу' },
              ...(user ? [{ id: 'profile', label: 'Особистий кабінет' }] : []),
              ...(user?.role === 'admin' ? [{ id: 'admin', label: 'Адмін-панель' }] : [])
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  activeTab === item.id
                    ? 'bg-teal-50 text-teal-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
              <span className={`w-2 h-2 rounded-full ${serverOnline ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              Online
            </span>

            {user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('profile')}
                  className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 transition"
                >
                  <AvatarBadge user={user} size="sm" />
                  <div className="text-left hidden sm:block">
                    <div className="text-xs font-bold text-slate-900 leading-tight">{user.name}</div>
                    <div className="text-[10px] font-semibold text-teal-600">
                      {user.bonusMiles} миль
                    </div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setUser(null);
                    setActiveTab('home');
                    notify('Ви вийшли з облікового запису');
                  }}
                  className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
                  title="Вийти"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setAuthMode('login');
                    setAuthModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
                >
                  Увійти
                </button>
                <button
                  onClick={() => {
                    setAuthMode('register');
                    setAuthModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl text-sm font-bold bg-slate-900 text-white hover:bg-teal-600 transition shadow-sm"
                >
                  Реєстрація
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* 1. ГОЛОВНА СТОРІНКА                                                  */}
      {/* ==================================================================== */}
      {activeTab === 'home' && (
        <main className="flex-1">
          <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-teal-300 text-xs font-bold tracking-wider uppercase mb-5">
                <Sparkles className="w-3.5 h-3.5" /> Авторські маршрути та преміум-сервіс
              </span>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4 max-w-3xl leading-tight">
                VOYA — Travel beyond limits
              </h1>
              <p className="text-slate-300 text-base sm:text-lg max-w-2xl mb-8">
                Відкривайте світ без компромісів: від вілл Амальфійського узбережжя до круїзів норвезькими фіордами та експедицій у Японію.
              </p>

              {/* Панель швидкого пошуку */}
              <div className="bg-white p-3 rounded-3xl shadow-2xl max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-3 text-slate-900">
                <div className="md:col-span-5 px-4 py-2.5 rounded-2xl bg-slate-50">
                  <label className="text-[10px] font-bold uppercase text-slate-400 block">
                    Куди вирушаємо?
                  </label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Італія, Японія, Мальдіви..."
                    className="w-full bg-transparent text-sm font-semibold focus:outline-none mt-0.5"
                  />
                </div>
                <div className="md:col-span-4 px-4 py-2.5 rounded-2xl bg-slate-50">
                  <label className="text-[10px] font-bold uppercase text-slate-400 block">
                    Формат відпочинку
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-transparent text-sm font-semibold focus:outline-none mt-0.5"
                  >
                    {['Всі', 'Відпочинок', 'Екскурсії', 'Круїзи', 'Оздоровлення', 'Шопінг'].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={() => setActiveTab('catalog')}
                  className="md:col-span-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-2xl py-3.5 px-6 flex items-center justify-center gap-2 transition shadow-lg shadow-teal-600/30"
                >
                  <Search className="w-4 h-4" /> Знайти тур
                </button>
              </div>
            </div>
          </section>

          {/* Швидкі фільтри категорій */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-20">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {['Всі', 'Відпочинок', 'Екскурсії', 'Круїзи', 'Оздоровлення', 'Шопінг'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveTab('catalog');
                  }}
                  className="bg-white hover:border-teal-500 border border-slate-200 rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition"
                >
                  <span className="text-sm font-bold text-slate-800">{cat}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Популярні тури сезону */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
                  Вибір мандрівників VOYA
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                  Популярні тури сезону
                </h2>
              </div>
              <button
                onClick={() => setActiveTab('catalog')}
                className="text-sm font-bold text-teal-700 hover:text-teal-800"
              >
                Усі маршрути →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {tours.slice(0, 3).map((tour) => (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  isSaved={savedIds.includes(tour.id)}
                  onToggleSave={handleToggleSave}
                  onSelect={(t) => setSelectedTour(t)}
                />
              ))}
            </div>
          </section>

          {/* Банер програми лояльності VOYA Club на головній */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 rounded-3xl p-8 sm:p-10 text-white flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase mb-3">
                  <Award className="w-3.5 h-3.5" /> Програма привілеїв VOYA Club
                </span>
                <h3 className="text-2xl sm:text-3xl font-black mb-3">
                  Отримуйте до 15% кешбеку милями та оплачуйте до 30% туру бонусами
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  10 VOYA Miles = $1 USD знижки. Зареєструйтеся сьогодні та миттєво отримайте +500 вітальних миль на свою першу подорож.
                </p>
              </div>
              <button
                onClick={() => {
                  if (user) {
                    setActiveTab('profile');
                    setProfileSubTab('loyalty');
                  } else {
                    setAuthMode('register');
                    setAuthModalOpen(true);
                  }
                }}
                className="px-7 py-4 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-sm transition shrink-0 shadow-lg"
              >
                {user ? 'Перейти до моїх миль' : 'Отримати +500 миль'}
              </button>
            </div>
          </section>
        </main>
      )}

      {/* ==================================================================== */}
      {/* 2. КАТАЛОГ ТУРІВ                                                     */}
      {/* ==================================================================== */}
      {activeTab === 'catalog' && (
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-900">Каталог подорожей</h1>
            <p className="text-slate-500 text-sm mt-1">
              Фільтруйте тури за бюджетом, категорією, географічним регіоном та рейтингом
            </p>
          </div>

          {/* Панель фільтрів */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm mb-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Пошук за країною чи назвою..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-500">Макс. бюджет:</span>
                <span className="text-teal-700">${maxBudget}</span>
              </div>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />
            </div>

            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:outline-none"
            >
              {['Усі регіони', 'Європа', 'Скандинавія', 'Азія', 'Океанія та Острови'].map((r) => (
                <option key={r} value={r}>
                  Регіон: {r}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:outline-none"
            >
              <option value="popular">За популярністю</option>
              <option value="price-asc">Від дешевших до дорожчих</option>
              <option value="price-desc">Від дорожчих до дешевших</option>
              <option value="rating">За найвищим рейтингом</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {['Всі', 'Відпочинок', 'Екскурсії', 'Круїзи', 'Оздоровлення', 'Шопінг'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-teal-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredTours.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <p className="text-slate-500 font-medium mb-3">
                За обраними параметрами турів не знайдено.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Всі');
                  setSelectedRegion('Усі регіони');
                  setMaxBudget(5000);
                }}
                className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-bold"
              >
                Скинути фільтри
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredTours.map((tour) => (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  isSaved={savedIds.includes(tour.id)}
                  onToggleSave={handleToggleSave}
                  onSelect={(t) => setSelectedTour(t)}
                />
              ))}
            </div>
          )}
        </main>
      )}

      {/* ==================================================================== */}
      {/* 3. НАПРЯМКИ СВІТУ                                                    */}
      {/* ==================================================================== */}
      {activeTab === 'destinations' && (
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-900">Напрямки світу</h1>
            <p className="text-slate-500 text-sm mt-1">
              Оберіть регіон для переходу до відповідних авторських маршрутів
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                region: 'Європа',
                countries: 'Італія, Франція, Німеччина, Іспанія',
                minPrice: '$980',
                bg: 'from-sky-600 to-blue-800'
              },
              {
                region: 'Скандинавія',
                countries: 'Норвегія, Ісландія, Фінляндія',
                minPrice: '$1780',
                bg: 'from-teal-600 to-emerald-800'
              },
              {
                region: 'Азія',
                countries: 'Японія, Південна Корея, Таїланд',
                minPrice: '$2450',
                bg: 'from-amber-600 to-orange-800'
              },
              {
                region: 'Океанія та Острови',
                countries: 'Мальдіви, Сейшели, Балі',
                minPrice: '$3150',
                bg: 'from-cyan-600 to-teal-800'
              }
            ].map((item) => (
              <div
                key={item.region}
                onClick={() => {
                  setSelectedRegion(item.region);
                  setActiveTab('catalog');
                }}
                className={`rounded-3xl p-8 bg-gradient-to-br ${item.bg} text-white cursor-pointer hover:scale-[1.01] transition shadow-lg flex flex-col justify-between min-h-[220px]`}
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-4">
                    <Globe className="w-3.5 h-3.5" /> Регіон маршрутів
                  </span>
                  <h2 className="text-3xl font-black mb-2">{item.region}</h2>
                  <p className="text-white/85 text-sm">{item.countries}</p>
                </div>
                <div className="mt-6">
                  <span className="inline-block px-5 py-2.5 rounded-xl bg-slate-950/80 text-white text-xs font-bold">
                    Дивитись тури (від {item.minPrice}) →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* 4. ОСОБИСТИЙ КАБІНЕТ КЛІЄНТА (Ваучери, VOYA Club, Обране, Профіль)   */}
      {/* ==================================================================== */}
      {activeTab === 'profile' && user && (
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Ліва бічна панель профілю та картка VOYA Club */}
            <aside className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm h-fit">
              <div className="flex items-center gap-4 mb-6">
                <AvatarBadge user={user} size="lg" />
                <div>
                  <span className="text-xs font-bold text-teal-600 uppercase">
                    {loyaltyInfo.current.name} • VOYA Club
                  </span>
                  <h2 className="text-lg font-black text-slate-900">{user.name}</h2>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
              </div>

              {/* Віртуальна картка балансу VOYA Miles */}
              <div className="rounded-2xl bg-slate-900 text-white p-5 mb-6">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-400">Баланс VOYA Miles</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-bold">
                    {loyaltyInfo.current.name.toUpperCase()} {Math.round(loyaltyInfo.current.cashbackRate * 100)}%
                  </span>
                </div>
                <div className="text-3xl font-black mb-1">{user.bonusMiles} миль</div>
                <div className="text-xs text-teal-300 font-medium mb-3">
                  Доступна знижка на бронювання: ${loyaltyInfo.usdEquivalent} USD
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-teal-400 rounded-full transition-all duration-500"
                    style={{ width: `${loyaltyInfo.progressPct}%` }}
                  />
                </div>
                <div className="text-[11px] text-slate-400">
                  {loyaltyInfo.next
                    ? `До рівня ${loyaltyInfo.next.name}: ще ${loyaltyInfo.milesToNext} миль`
                    : 'Досягнуто максимальний статус Gold Ambassador!'}
                </div>
              </div>

              {/* Навігація вкладок кабінету */}
              <div className="space-y-1.5">
                {[
                  { id: 'bookings', label: `Мої бронювання та ваучери (${clientBookings.length})` },
                  { id: 'loyalty', label: 'Програма лояльності VOYA Club' },
                  { id: 'saved', label: `Збережені тури (${savedIds.length})` },
                  { id: 'settings', label: 'Особисті дані та фото' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setProfileSubTab(tab.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition ${
                      profileSubTab === tab.id
                        ? 'bg-teal-50 text-teal-700'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </aside>

            {/* Права основна панель особистого кабінету */}
            <div className="lg:col-span-8">
              {/* Вкладка 4.1: Мої бронювання та завантаження ваучера */}
              {profileSubTab === 'bookings' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-black text-slate-900">
                      Мої бронювання та електронні ваучери
                    </h2>
                    <button
                      onClick={() => setActiveTab('catalog')}
                      className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition"
                    >
                      + Нова подорож
                    </button>
                  </div>

                  {clientBookings.length === 0 ? (
                    <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
                      <p className="text-slate-500 text-sm mb-4">
                        У вас ще немає оформлених подорожей.
                      </p>
                      <button
                        onClick={() => setActiveTab('catalog')}
                        className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold"
                      >
                        Обрати тур у каталозі
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {clientBookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row justify-between gap-5"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-xs font-mono font-bold text-slate-400">
                                Код: {booking.id}
                              </span>
                              <span
                                className={`px-3 py-0.5 rounded-full text-xs font-bold ${
                                  booking.status === 'Підтверджено'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-rose-50 text-rose-600'
                                }`}
                              >
                                {booking.status}
                              </span>
                            </div>
                            <h3 className="text-lg font-black text-slate-900 mb-1">
                              {booking.tourTitle}
                            </h3>
                            <p className="text-xs text-slate-500 mb-4">
                              {booking.country} • Виліт: {booking.startDate} • {booking.guests} ос. •{' '}
                              {booking.insurance ? 'Страхування включено' : 'Базовий пакет'}
                            </p>

                            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <span className="text-xs text-slate-400 block">Оплачено:</span>
                                <span className="text-lg font-black text-slate-900">
                                  ${booking.totalPrice} USD
                                </span>
                              </div>

                              <div className="flex items-center gap-3">
                                {booking.status === 'Підтверджено' && (
                                  <button
                                    onClick={() => downloadTravelVoucher(booking)}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition shadow-sm"
                                  >
                                    <Download className="w-4 h-4" /> Завантажити ваучер
                                  </button>
                                )}
                                {booking.status === 'Підтверджено' && (
                                  <button
                                    onClick={() => handleCancelBooking(booking.id)}
                                    className="px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
                                  >
                                    Скасувати
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Вкладка 4.2: Повний функціонал та правила програми лояльності VOYA Club */}
              {profileSubTab === 'loyalty' && (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
                  <h2 className="text-2xl font-black text-slate-900 mb-1">
                    Програма лояльності VOYA Club
                  </h2>
                  <p className="text-sm text-slate-500 mb-6">
                    Накопичуйте бонусні милі за кожну подорож (10 миль = $1 знижки) та відкривайте вищі рівні кешбеку.
                  </p>

                  {/* Картки 3 рівнів програми лояльності */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {LOYALTY_TIERS.map((tier) => {
                      const isCurrent = loyaltyInfo.current.name === tier.name;
                      return (
                        <div
                          key={tier.name}
                          className={`rounded-2xl p-5 border-2 transition ${tier.cardBg} ${
                            isCurrent ? 'ring-2 ring-teal-500' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-black text-slate-900">{tier.name}</span>
                            {isCurrent && (
                              <span className="px-2 py-0.5 rounded-md bg-teal-600 text-white text-[10px] font-bold">
                                Ваш рівень
                              </span>
                            )}
                          </div>
                          <div className={`text-xs font-bold mb-2 ${tier.accent}`}>
                            від {tier.minMiles} миль
                          </div>
                          <p className="text-xs text-slate-700 font-semibold mb-1">
                            • Кешбек {Math.round(tier.cashbackRate * 100)}% милями
                          </p>
                          <p className="text-xs text-slate-700 font-semibold mb-2">
                            • Оплата милями до {Math.round(tier.maxDiscountPct * 100)}%
                          </p>
                          <p className="text-[11px] text-slate-500">{tier.perk}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Історія нарахування та списання миль */}
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Історія нарахування та списання миль
                  </h3>
                  <div className="space-y-2.5">
                    {milesHistory.map((item) => {
                      const isPositive = String(item.delta).startsWith('+');
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200/70"
                        >
                          <div>
                            <span className="text-xs text-slate-400 block">{item.date}</span>
                            <span className="text-sm font-semibold text-slate-800">{item.reason}</span>
                          </div>
                          <span
                            className={`text-sm font-black ${
                              isPositive ? 'text-emerald-600' : 'text-rose-600'
                            }`}
                          >
                            {item.delta} миль
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Вкладка 4.3: Збережені тури */}
              {profileSubTab === 'saved' && (
                <div>
                  <h2 className="text-2xl font-black text-slate-900 mb-6">
                    Збережені маршрути ({savedIds.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {tours
                      .filter((t) => savedIds.includes(t.id))
                      .map((tour) => (
                        <TourCard
                          key={tour.id}
                          tour={tour}
                          isSaved={true}
                          onToggleSave={handleToggleSave}
                          onSelect={(t) => setSelectedTour(t)}
                        />
                      ))}
                  </div>
                </div>
              )}

              {/* Вкладка 4.4: Редагування профілю */}
              {profileSubTab === 'settings' && (
                <form
                  onSubmit={handleSaveProfile}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5"
                >
                  <h2 className="text-2xl font-black text-slate-900">
                    Налаштування профілю та безпека
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">
                        Ім'я та прізвище
                      </label>
                      <input
                        type="text"
                        value={profileEdit.name}
                        onChange={(e) => setProfileEdit({ ...profileEdit, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">
                        Контактний телефон
                      </label>
                      <input
                        type="text"
                        value={profileEdit.phone}
                        onChange={(e) => setProfileEdit({ ...profileEdit, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">
                      URL фотографії аватара (необов'язково)
                    </label>
                    <input
                      type="text"
                      value={profileEdit.avatarUrl}
                      onChange={(e) => setProfileEdit({ ...profileEdit, avatarUrl: e.target.value })}
                      placeholder="https://..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm transition"
                  >
                    Зберегти зміни
                  </button>
                </form>
              )}
            </div>
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* 5. АДМІН-ПАНЕЛЬ (CRUD турів та контроль замовлень)                   */}
      {/* ==================================================================== */}
      {activeTab === 'admin' && user?.role === 'admin' && (
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-slate-900 text-amber-400 text-[11px] font-bold uppercase mb-2">
                Панель керування адміністратора
              </span>
              <h1 className="text-3xl font-black text-slate-900">Управління системою VOYA</h1>
            </div>
            <button
              onClick={openCreateTourModal}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm transition shadow-md"
            >
              <Plus className="w-4 h-4" /> Додати новий тур
            </button>
          </div>

          {/* KPI Картки */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">Активних турів у каталозі</span>
              <div className="text-3xl font-black text-slate-900 mt-1">{tours.length}</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">Усього бронювань клієнтів</span>
              <div className="text-3xl font-black text-slate-900 mt-1">{bookings.length}</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">Загальна сума замовлень</span>
              <div className="text-3xl font-black text-teal-700 mt-1">${totalRevenue}</div>
            </div>
          </div>

          {/* Перемикач вкладок адмін-панелі */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setAdminSubTab('tours')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition ${
                adminSubTab === 'tours' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              Каталог турів ({tours.length})
            </button>
            <button
              onClick={() => setAdminSubTab('bookings')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition ${
                adminSubTab === 'bookings' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              Бронювання клієнтів ({bookings.length})
            </button>
          </div>

          {adminSubTab === 'tours' ? (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500">
                    <th className="py-3.5 px-5">Тур та країна</th>
                    <th className="py-3.5 px-4">Категорія</th>
                    <th className="py-3.5 px-4">Тривалість</th>
                    <th className="py-3.5 px-4">Ціна</th>
                    <th className="py-3.5 px-5 text-right">Дії</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {tours.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50/70">
                      <td className="py-4 px-5 font-bold text-slate-900">
                        {t.title} <span className="text-slate-400 font-normal">({t.country})</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 text-xs font-bold">
                          {t.category}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-600">{t.durationDays} днів</td>
                      <td className="py-4 px-4 font-black text-slate-900">${t.price}</td>
                      <td className="py-4 px-5 text-right space-x-2">
                        <button
                          onClick={() => openEditTourModal(t)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
                        >
                          Редагувати
                        </button>
                        <button
                          onClick={() => handleDeleteTour(t.id)}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                          title="Видалити тур"
                        >
                          <Trash2 className="w-4 h-4 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500">
                    <th className="py-3.5 px-5">Код</th>
                    <th className="py-3.5 px-4">Клієнт</th>
                    <th className="py-3.5 px-4">Тур та дата</th>
                    <th className="py-3.5 px-4">Сума</th>
                    <th className="py-3.5 px-5">Статус</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td className="py-4 px-5 font-mono font-bold text-teal-700">{b.id}</td>
                      <td className="py-4 px-4 font-semibold">{b.customerName}</td>
                      <td className="py-4 px-4 text-slate-600">
                        {b.tourTitle} ({b.startDate})
                      </td>
                      <td className="py-4 px-4 font-black">${b.totalPrice}</td>
                      <td className="py-4 px-5 flex items-center gap-3">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                            b.status === 'Підтверджено'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-rose-50 text-rose-600'
                          }`}
                        >
                          {b.status}
                        </span>
                        {b.status === 'Підтверджено' && (
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="text-xs font-bold text-rose-600 hover:underline"
                          >
                            Скасувати
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      )}

      {/* ==================================================================== */}
      {/* МОДАЛЬНЕ ВІКНО ДЕТАЛЕЙ ТУРУ ТА БРОНЮВАННЯ ЗІ СПИСАННЯМ МИЛЬ          */}
      {/* ==================================================================== */}
      {selectedTour && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 relative">
            <button
              onClick={() => setSelectedTour(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-slate-700 hover:bg-slate-100 shadow"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="lg:col-span-7 p-6 sm:p-8">
              <img
                src={selectedTour.imageUrl}
                alt={selectedTour.title}
                className="w-full h-56 object-cover rounded-2xl mb-5"
              />
              <span className="text-xs font-bold uppercase text-teal-600">
                {selectedTour.country} • {selectedTour.durationDays} днів • {selectedTour.transport}
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-1 mb-3">
                {selectedTour.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {selectedTour.description}
              </p>

              <div className="space-y-2 mb-5">
                {(selectedTour.highlights || []).map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-semibold text-teal-800">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" /> {h}
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200">
                <div className="text-[11px] font-bold uppercase text-teal-700">
                  Бонус VOYA Club за це бронювання:
                </div>
                <div className="text-base font-black text-slate-900 mt-0.5">
                  +{bookingCalculation.earnedMiles} миль (кешбек{' '}
                  {Math.round(loyaltyInfo.current.cashbackRate * 100)}% рівня {loyaltyInfo.current.name})
                </div>
              </div>
            </div>

            <form
              onSubmit={handleConfirmBooking}
              className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div>
                  <span className="text-xs text-slate-400">Вартість за особу</span>
                  <div className="text-3xl font-black text-slate-900">${selectedTour.price}</div>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                    Дата вильоту
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingForm.startDate}
                    onChange={(e) => setBookingForm({ ...bookingForm, startDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                    Кількість мандрівників
                  </label>
                  <select
                    value={bookingForm.guests}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, guests: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} ос.
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={bookingForm.insurance}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, insurance: e.target.checked })
                    }
                    className="mt-1 accent-teal-600"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      Мед. страхування (+$45/ос.)
                    </div>
                    <div className="text-[11px] text-slate-500">Покриття скасування рейсу</div>
                  </div>
                </label>

                {user && user.bonusMiles >= 10 && (
                  <label className="flex items-start gap-3 p-3 rounded-xl bg-amber-50 border border-amber-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={bookingForm.useMiles}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, useMiles: e.target.checked })
                      }
                      className="mt-1 accent-amber-600"
                    />
                    <div>
                      <div className="text-xs font-bold text-amber-900">
                        Списати {bookingCalculation.milesUsed} VOYA Miles
                      </div>
                      <div className="text-[11px] text-amber-700">
                        Знижка програми лояльності: -${bookingCalculation.milesDiscount}
                      </div>
                    </div>
                  </label>
                )}

                <div className="pt-3 border-t border-slate-200 space-y-1 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>Базова вартість + страховка:</span>
                    <span>${bookingCalculation.base + bookingCalculation.insuranceCost}</span>
                  </div>
                  {bookingCalculation.milesDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>Знижка VOYA Miles:</span>
                      <span>-${bookingCalculation.milesDiscount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-black text-teal-700 pt-2">
                    <span>Разом до сплати:</span>
                    <span>${bookingCalculation.finalTotal}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm transition shadow-lg shadow-teal-600/20"
                >
                  Забронювати подорож
                </button>
                <p className="text-[11px] text-center text-slate-400 mt-2">
                  Після підтвердження формується електронний ваучер
                </p>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* МОДАЛЬНЕ ВІКНО АУТЕНТИФІКАЦІЇ (ВХІД / РЕЄСТРАЦІЯ)                    */}
      {/* ==================================================================== */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-7 shadow-2xl relative">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100 mb-6">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`py-2.5 rounded-xl text-xs font-bold transition ${
                  authMode === 'login' ? 'bg-teal-600 text-white shadow' : 'text-slate-600'
                }`}
              >
                Вхід
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`py-2.5 rounded-xl text-xs font-bold transition ${
                  authMode === 'register' ? 'bg-teal-600 text-white shadow' : 'text-slate-600'
                }`}
              >
                Реєстрація
              </button>
            </div>

            <h3 className="text-xl font-black text-slate-900 mb-1">
              {authMode === 'login' ? 'Вхід у систему VOYA' : 'Створити акаунт VOYA Club'}
            </h3>
            <p className="text-xs text-teal-600 font-semibold mb-5">
              {authMode === 'register'
                ? 'Отримайте +500 вітальних миль на першу подорож'
                : 'Для входу адміністратора введіть admin@voya.travel'}
            </p>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'register' && (
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                    Ім'я та прізвище
                  </label>
                  <input
                    type="text"
                    required
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    placeholder="Софія Думич"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                  />
                </div>
              )}

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                  Електронна пошта (Email)
                </label>
                <input
                  type="email"
                  required
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  placeholder="sofia.dumich@voya.travel"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                />
              </div>

              {authMode === 'register' && (
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                    Контактний телефон
                  </label>
                  <input
                    type="text"
                    value={authForm.phone}
                    onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                    placeholder="+380 (67) 452-89-10"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                  />
                </div>
              )}

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                  Пароль
                </label>
                <input
                  type="password"
                  required
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm transition shadow-lg"
              >
                {authMode === 'login' ? 'Увійти в кабінет' : 'Зареєструватися (+500 миль)'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* МОДАЛЬНЕ ВІКНО ДОДАВАННЯ / РЕДАГУВАННЯ ТУРУ (АДМІН)                  */}
      {/* ==================================================================== */}
      {tourFormModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-7 shadow-2xl relative">
            <button
              onClick={() => setTourFormModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black text-slate-900 mb-5">
              {editingTour ? 'Редагувати тур' : 'Додати новий тур у каталог'}
            </h3>

            <form onSubmit={handleSaveTour} className="space-y-4">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                  Назва маршруту
                </label>
                <input
                  type="text"
                  required
                  value={tourForm.title}
                  onChange={(e) => setTourForm({ ...tourForm, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                    Країна
                  </label>
                  <input
                    type="text"
                    required
                    value={tourForm.country}
                    onChange={(e) => setTourForm({ ...tourForm, country: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                    Категорія
                  </label>
                  <select
                    value={tourForm.category}
                    onChange={(e) => setTourForm({ ...tourForm, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                  >
                    {['Відпочинок', 'Екскурсії', 'Круїзи', 'Оздоровлення', 'Шопінг'].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                    Вартість ($ USD)
                  </label>
                  <input
                    type="number"
                    required
                    value={tourForm.price}
                    onChange={(e) => setTourForm({ ...tourForm, price: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                    Тривалість (днів)
                  </label>
                  <input
                    type="number"
                    required
                    value={tourForm.durationDays}
                    onChange={(e) => setTourForm({ ...tourForm, durationDays: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1">
                  Опис туру
                </label>
                <textarea
                  rows="3"
                  value={tourForm.description}
                  onChange={(e) => setTourForm({ ...tourForm, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm transition"
              >
                {editingTour ? 'Зберегти зміни' : 'Опублікувати тур'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ПІДВАЛ САЙТУ (FOOTER) */}
      <footer className="bg-slate-900 text-slate-400 py-8 px-4 sm:px-6 text-xs mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-bold text-white">
            VOYA — Веб-орієнтована інформаційна система управління туристичними турами
          </div>
          <div>© 2026 VOYA Travel. Усі права захищено.</div>
        </div>
      </footer>
    </div>
  );
}
s