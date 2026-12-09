package tour.system.db;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import tour.system.entity.*;

public class FirebaseDB {
    private static final String FIREBASE_URL = "https://voya-travel-feadf-default-rtdb.firebaseio.com";
    private static final HttpClient client = HttpClient.newHttpClient();

    private static final List<TourPackage> defaultTours = new ArrayList<>();

    static {
        defaultTours.add(new RestTour(1, "Лазурне узбережжя та вілли Амальфі", "Італія", "Авіапереліт", "Сніданки та вечері (HB)", 7, 1290.00, 4.9,
            "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80",
            "Панорамні тераси над Тірренським морем, приватний пляжний клуб у Позітано та гастрономічні вечори."));
        defaultTours.add(new ExcursionTour(2, "Таємниці Кіото та вогні Токіо", "Японія", "Авіапереліт + Сінкансен", "Сніданки (BB)", 10, 2450.00, 5.0,
            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80",
            "Бамбуковий ліс Арашіяма, чайна церемонія з майстрами, нічний Сібуя та панорама гори Фудзі."));
        defaultTours.add(new CruiseTour(3, "Фіорди Півночі: лайнер преміум-класу", "Норвегія", "Круїзний лайнер", "Все включено (AI)", 8, 1780.00, 4.9,
            "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80",
            "Подорож крізь Гейрангер-фіорд, водоспади Сім сестер та панорамні каюти з балконом."));
        defaultTours.add(new MedicalTour(4, "Термальні джерела Баден-Бадена", "Німеччина", "Авіапереліт + Трансфер", "Дієтичне харчування (FB)", 9, 1540.00, 4.8,
            "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=80",
            "Індивідуальна SPA-програма відновлення, мінеральні басейни Каракалла та прогулянки Шварцвальдом."));
        defaultTours.add(new ShoppingTour(5, "Тиждень високої моди в Мілані", "Італія", "Авіапереліт", "Сніданки (BB)", 5, 980.00, 4.7,
            "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1000&q=80",
            "Шопінг у Квадраті моди з персональним стилістом та поїздка в аутлет Serravalle Designer Outlet."));
        defaultTours.add(new RestTour(6, "Приватний атол та водні вілли", "Мальдіви", "Авіа + Гідролітак", "Ультра Все включено (UAI)", 7, 3150.00, 5.0,
            "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80",
            "Білосніжний пісок, кораловий риф біля власної тераси та вечеря під зорями на березі океану."));
        defaultTours.add(new ExcursionTour(7, "Скандинавська казка та Північне сяйво", "Ісландія", "Авіа + Позашляховик", "Сніданки (BB)", 6, 2120.00, 4.9,
            "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=1000&q=80",
            "Блакитна лагуна, Золоте кільце гейзерів, чорні пляжі Віка та нічне полювання за Aurora Borealis."));
        defaultTours.add(new CruiseTour(8, "Середземноморська перлина: від Барселони до Риму", "Іспанія / Італія", "Круїзний лайнер", "Повний пансіон (FB+)", 7, 1390.00, 4.8,
            "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1000&q=80",
            "Барселона, Пальма-де-Майорка, Марсель, Генуя та Рим за одну подорож без переїздів між готелями."));
        defaultTours.add(new RestTour(9, "Лазурний берег: Канни та Сен-Тропе", "Франція", "Авіапереліт", "Сніданки (BB)", 6, 1690.00, 4.9,
            "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=1000&q=80",
            "Бутік-готель на набережній Круазетт, приватні пляжні клуби, прогулянка до Монако та вечірній променад у Сен-Тропе."));
        defaultTours.add(new RestTour(10, "Санторіні: заходи сонця в Ії", "Греція", "Авіапереліт", "Сніданки та вечері (HB)", 7, 1450.00, 5.0,
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80",
            "Білосніжні печерні вілли над кальдерою, приватний катамаран на заході сонця та дегустація вулканічних вин."));
        defaultTours.add(new RestTour(11, "Балі: джунглі Убуда та океан Нуса-Дуа", "Індонезія", "Авіапереліт", "Сніданки (BB)", 10, 1890.00, 4.9,
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80",
            "Рисові тераси Тегалаланг, вілла з інфініті-басейном у тропічному лісі та 5 днів релаксу на узбережжі Індійського океану."));
        defaultTours.add(new RestTour(12, "Сейшельський рай: острів Праслен та Ла-Діг", "Сейшели", "Авіа + Пором", "Сніданки та вечері (HB)", 8, 2790.00, 5.0,
            "https://images.unsplash.com/photo-1589979481223-deb893043163?auto=format&fit=crop&w=1000&q=80",
            "Гранітні валуни пляжу Анс Сурс д’Аржан, заповідник Валле-де-Ме та відокремлені бухти з бірюзовою водою."));
        defaultTours.add(new RestTour(13, "Дубай та пустеля Руб-ель-Халі", "ОАЕ", "Авіапереліт", "Сніданки та вечері (HB)", 6, 1580.00, 4.8,
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80",
            "Панорамний готель у Dubai Marina, вечеря у пустельному оазисі під зорями та квитки на оглядовий майданчик Burj Khalifa."));
        defaultTours.add(new ExcursionTour(14, "Імператорський Рим та пагорби Тоскани", "Італія", "Авіа + Швидкісний потяг", "Сніданки (BB)", 7, 1340.00, 4.9,
            "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1000&q=80",
            "Приватний вхід у Ватикан та Колізей без черг, галерея Уффіці у Флоренції та дегустація вин у долині К’янті."));
        defaultTours.add(new ExcursionTour(15, "Магія Марокко: Марракеш та Сахара", "Марокко", "Авіа + Позашляховик", "Сніданки та вечері (HB)", 8, 1420.00, 4.9,
            "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1000&q=80",
            "Автентичні ріади у старій медині Марракеша, касба Айт-Бен-Хадду та ніч у розкішному глемпінгу серед дюн Мерзуги."));
        defaultTours.add(new ExcursionTour(16, "Загадки Перу: Мачу-Пікчу та Куско", "Перу", "Авіа + Панорамний потяг", "Сніданки (BB)", 10, 2680.00, 5.0,
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1000&q=80",
            "Священна долина інків, поїздка панорамним потягом Vistadome до цитаделі Мачу-Пікчу та різнокольорові гори Вінікунка."));
        defaultTours.add(new ExcursionTour(17, "Сінгапур та хмарочоси майбутнього", "Сінгапур", "Авіапереліт", "Сніданки (BB)", 6, 2190.00, 4.9,
            "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=80",
            "Футуристичні сади Gardens by the Bay, вечірнє світлове шоу біля Marina Bay Sands та гастротур кварталами Чайнатауна."));
        defaultTours.add(new ExcursionTour(18, "Скарби Шотландії: Единбург та острів Скай", "Велика Британія", "Авіа + Мінівен", "Сніданки (BB)", 7, 1620.00, 4.8,
            "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&w=1000&q=80",
            "Королівська миля Единбурга, віадук Гленфіннан, туманні скелі острова Скай та дегустація односолодового віскі."));
        defaultTours.add(new CruiseTour(19, "Грецькі острови: круїз Егейським морем", "Греція / Туреччина", "Круїзний лайнер", "Все включено (AI)", 7, 1490.00, 4.9,
            "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1000&q=80",
            "Афіни, Міконос, Родос, Санторіні та стародавній Ефес на сучасному лайнері з вечірніми шоу та панорамними ресторанами."));
        defaultTours.add(new CruiseTour(20, "Карибська симфонія: Багами та Ямайка", "Багами / Ямайка", "Круїзний лайнер", "Ультра Все включено (UAI)", 9, 2390.00, 4.9,
            "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1000&q=80",
            "Приватний острів круїзної компанії на Багамах, водоспади річки Данн на Ямайці та бірюзові лагуни Кайманових островів."));
        defaultTours.add(new CruiseTour(21, "Балтійські столиці та шведські шхери", "Швеція / Фінляндія", "Круїзний лайнер", "Сніданки та вечері (HB)", 6, 1180.00, 4.8,
            "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&w=1000&q=80",
            "Стокгольм, Гельсінкі, Таллінн та Копенгаген із мальовничим проходженням тисячі островів Стокгольмського архіпелагу."));
        defaultTours.add(new CruiseTour(22, "Аляска: льодовики та кити", "США / Канада", "Круїзний лайнер", "Повний пансіон (FB+)", 8, 2540.00, 5.0,
            "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1000&q=80",
            "Вихід із Ванкувера через Внутрішній прохід до льодовика Хаббард, спостереження за горбатими китами та історичний Джуно."));
        defaultTours.add(new MedicalTour(23, "Альпійський детокс у Швейцарії", "Швейцарія", "Авіа + Панорамний потяг", "Дієтичне харчування (FB)", 7, 2890.00, 5.0,
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80",
            "Термальні басейни Лейкербада з видом на засніжені Альпи, чекап організму, дихальні практики та гірські прогулянки."));
        defaultTours.add(new MedicalTour(24, "Аюрведа та йога-ретрит у Кералі", "Індія", "Авіапереліт", "Аюрведичне меню (FB)", 10, 1650.00, 4.9,
            "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80",
            "Сертифікований аюрведичний курорт біля Аравійського моря, щоденні процедури Панчакарма, ранкова йога та круїз каналами Алеппі."));
        defaultTours.add(new MedicalTour(25, "Термальні купальні Будапешта та Хевіза", "Угорщина", "Потяг / Індивідуальний трансфер", "Сніданки та вечері (HB)", 6, 890.00, 4.8,
            "https://images.unsplash.com/photo-1551867633-194f125bddfa?auto=format&fit=crop&w=1000&q=80",
            "Купання в найбільшому термальному озері Європи Хевіз, релакс у купальнях Сечені та вечірній круїз по Дунаю."));
        defaultTours.add(new MedicalTour(26, "Таласотерапія на узбережжі Бретані", "Франція", "Авіа + TGV", "Сніданки та вечері (HB)", 7, 1940.00, 4.9,
            "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80",
            "Океанічна таласотерапія в Сен-Мало, обгортання ламінарією, басейни з підігрітою морською водою та прогулянки до Мон-Сен-Мішель."));
        defaultTours.add(new ShoppingTour(27, "Haute Couture вікенд у Парижі", "Франція", "Авіапереліт", "Сніданки (BB)", 5, 1350.00, 4.9,
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
            "Шопінг-супровід на авеню Монтень та у Galeries Lafayette з VIP-лаунжем, Tax-Free оформлення та поїздка в La Vallée Village."));
        defaultTours.add(new ShoppingTour(28, "Сеул: K-Beauty, мода та люкс-бутіки", "Південна Корея", "Авіапереліт", "Сніданки (BB)", 7, 2150.00, 4.9,
            "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1000&q=80",
            "Флагманські бутіки району Каннам та Апкучжон, персональний підбір догляду у преміальних K-Beauty студіях та дизайнерський квартал Сонсу."));
        defaultTours.add(new ShoppingTour(29, "Лондон: Бонд-стріт, Harrods та Севіл-Роу", "Велика Британія", "Авіапереліт", "Сніданки (BB)", 5, 1590.00, 4.8,
            "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=80",
            "Приватний шопінг у легендарному універмазі Harrods, бутіки New Bond Street та виїзд потягом до аутлет-містечка Bicester Village."));
        defaultTours.add(new ShoppingTour(30, "Нью-Йорк: П’ята авеню та бутіки Сохо", "США", "Авіапереліт", "Сніданки (BB)", 6, 2290.00, 4.9,
            "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=80",
            "Флагмани Saks Fifth Avenue та Bergdorf Goodman, концепт-стори Сохо та поїздка у найбільший преміум-аутлет Woodbury Common."));
    }

    public static void initializeDefaults() {
        getTours();
        if (findUserByEmail("sofia.dumich@voya.travel") == null) {
            User demo = new User("USR-1001", "Софія Думіч", "sofia.dumich@voya.travel", "123456",
                    "+380674128910", "VOYA Explorer", 2450, "user", "");
            saveUser(demo);
        }
        if (findUserByEmail("admin@voya.travel") == null) {
            User admin = new User("ADM-0001", "Адміністратор VOYA", "admin@voya.travel", "admin123",
                    "+380800300889", "VOYA Admin", 9999, "admin", "");
            saveUser(admin);
        }
    }

    // --- TOURS (CRUD in Firebase) ---
   public static List<TourPackage> getTours() {
        List<TourPackage> result = new ArrayList<>();
        Map<Integer, TourPackage> byId = new LinkedHashMap<>();
        try {
            String response = sendRequest("GET", "/tours.json", null);
            if (response == null || response.equals("null") || response.isBlank()) {
                for (TourPackage t : defaultTours) {
                    saveTour(t);
                }
                return new ArrayList<>(defaultTours);
            }
            Matcher objMatcher = Pattern.compile("\\{[^{}]+\\}").matcher(response);
            while (objMatcher.find()) {
                String obj = objMatcher.group();
                int id = extractInt(obj, "id", 0);
                if (id <= 0) continue;
                String title = extractStr(obj, "title", "Авторський тур");
                String country = extractStr(obj, "country", "Європа");
                String category = extractStr(obj, "category", "Відпочинок");
                String transport = extractStr(obj, "transport", "Авіапереліт");
                String meals = extractStr(obj, "meals", "Сніданки (BB)");
                int durationDays = extractInt(obj, "durationDays", 7);
                double price = extractDouble(obj, "price", 1000.0);
                double rating = extractDouble(obj, "rating", 4.9);
                String imageUrl = extractStr(obj, "imageUrl",
                        "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1000&q=80");
                String description = extractStr(obj, "description", "");

                byId.put(id, new TourPackage(id, title, country, category, transport, meals,
                        durationDays, price, rating, imageUrl, description));
            }
            result.addAll(byId.values());
            for (TourPackage def : defaultTours) {
                boolean exists = result.stream().anyMatch(t -> t.getId() == def.getId());
                if (!exists) {
                    saveTour(def);
                    result.add(def);
                }
            }
            result.sort(Comparator.comparingInt(TourPackage::getId));
        } catch (Exception e) {
            System.err.println("Помилка синхронізації турів з Firebase: " + e.getMessage());
            return new ArrayList<>(defaultTours);
        }
        return result.isEmpty() ? new ArrayList<>(defaultTours) : result;
    }

    public static void saveTour(TourPackage t) {
        try {
            sendRequest("PUT", "/tours/tour_" + t.getId() + ".json", t.toJson());
        } catch (Exception e) {
            System.err.println("Помилка збереження туру у Firebase: " + e.getMessage());
        }
    }

    public static boolean deleteTour(int id) {
        try {
            sendRequest("DELETE", "/tours/tour_" + id + ".json", null);
            return true;
        } catch (Exception e) {
            System.err.println("Помилка видалення туру у Firebase: " + e.getMessage());
            return false;
        }
    }

    // --- USERS ---
    public static List<User> getAllUsers() {
        List<User> users = new ArrayList<>();
        try {
            String response = sendRequest("GET", "/users.json", null);
            if (response == null || response.equals("null") || response.isBlank()) {
                return users;
            }
            Matcher objMatcher = Pattern.compile("\\{[^{}]+\\}").matcher(response);
            while (objMatcher.find()) {
                String obj = objMatcher.group();
                String id = extractStr(obj, "id", "USR-0000");
                String name = extractStr(obj, "name", "Мандрівник");
                String email = extractStr(obj, "email", "");
                String password = extractStr(obj, "password", "");
                String phone = extractStr(obj, "phone", "");
                String tier = extractStr(obj, "tier", "VOYA Member");
                int bonusMiles = extractInt(obj, "bonusMiles", 500);
                String role = extractStr(obj, "role", "user");
                String avatarUrl = extractStr(obj, "avatarUrl", "");
                if (!email.isEmpty()) {
                    users.add(new User(id, name, email, password, phone, tier, bonusMiles, role, avatarUrl));
                }
            }
        } catch (Exception e) {
            System.err.println("Помилка читання користувачів з Firebase: " + e.getMessage());
        }
        return users;
    }

    public static User findUserByEmail(String email) {
        if (email == null) return null;
        for (User u : getAllUsers()) {
            if (u.getEmail().equalsIgnoreCase(email.trim())) {
                return u;
            }
        }
        return null;
    }

    public static void saveUser(User u) {
        try {
            String safeKey = emailToKey(u.getEmail());
            sendRequest("PUT", "/users/" + safeKey + ".json", u.toJsonWithPassword());
        } catch (Exception e) {
            System.err.println("Помилка збереження користувача у Firebase: " + e.getMessage());
        }
    }

    private static String emailToKey(String email) {
        return email.trim().toLowerCase().replace(".", "_").replace("@", "_at_").replaceAll("[^a-z0-9_]", "");
    }

    // --- BOOKINGS ---
    public static List<Booking> getBookings(String filterEmail) {
        List<Booking> result = new ArrayList<>();
        try {
            String response = sendRequest("GET", "/bookings.json", null);
            if (response == null || response.equals("null") || response.isBlank()) {
                return result;
            }
            Matcher objMatcher = Pattern.compile("\\{[^{}]+\\}").matcher(response);
            while (objMatcher.find()) {
                String obj = objMatcher.group();
                String id = extractStr(obj, "id", "VY-0000");
                int tourId = extractInt(obj, "tourId", 1);
                String tourTitle = extractStr(obj, "tourTitle", "Тур");
                String country = extractStr(obj, "country", "Європа");
                String customerName = extractStr(obj, "customerName", "Клієнт");
                String customerEmail = extractStr(obj, "customerEmail", "");
                String startDate = extractStr(obj, "startDate", "2026-07-01");
                int guests = extractInt(obj, "guests", 1);
                boolean insurance = obj.contains("\"insurance\":true");
                double totalPrice = extractDouble(obj, "totalPrice", 0.0);
                String status = extractStr(obj, "status", "Підтверджено");

                if (filterEmail == null || filterEmail.isEmpty() || customerEmail.equalsIgnoreCase(filterEmail)) {
                    result.add(new Booking(id, tourId, tourTitle, country, customerName, customerEmail,
                            startDate, guests, insurance, totalPrice, status));
                }
            }
        } catch (Exception e) {
            System.err.println("Помилка читання бронювань з Firebase: " + e.getMessage());
        }
        return result;
    }

    public static void addBooking(Booking b) {
        try {
            sendRequest("PUT", "/bookings/" + b.getId() + ".json", b.toJson());
        } catch (Exception e) {
            System.err.println("Помилка запису бронювання у Firebase: " + e.getMessage());
        }
    }

    public static boolean cancelBooking(String id) {
        try {
            String existing = sendRequest("GET", "/bookings/" + id + ".json", null);
            if (existing != null && !existing.equals("null") && !existing.isBlank()) {
                sendRequest("PATCH", "/bookings/" + id + ".json", "{\"status\":\"Скасовано\"}");
                return true;
            }
            String allJson = sendRequest("GET", "/bookings.json", null);
            if (allJson != null && !allJson.equals("null")) {
                java.util.regex.Matcher m = java.util.regex.Pattern.compile("\"([^\"]+)\":\\{[^{}]*\"id\":\"" + java.util.regex.Pattern.quote(id) + "\"").matcher(allJson);
                if (m.find()) {
                    sendRequest("PATCH", "/bookings/" + m.group(1) + ".json", "{\"status\":\"Скасовано\"}");
                    return true;
                }
            }
            return true;
        } catch (Exception e) {
            System.err.println("Помилка оновлення статусу у Firebase: " + e.getMessage());
            return false;
        }
    }

    public static String getReviewsJson() {
        try {
            String res = sendRequest("GET", "/reviews.json", null);
            if (res == null || res.isBlank() || "null".equals(res.trim())) {
                return "{}";
            }
            return res;
        } catch (Exception e) {
            e.printStackTrace();
            return "{}";
        }
    }

    public static boolean saveReview(int tourId, String reviewId, String jsonBody) {
        try {
            String safeId = reviewId.replaceAll("[^a-zA-Z0-9_-]", "");
            if (safeId.isEmpty()) {
                safeId = "rev-" + System.currentTimeMillis();
            }
            sendRequest("PUT", "/reviews/tour_" + tourId + "/" + safeId + ".json", jsonBody);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    private static String sendRequest(String method, String path, String body) throws Exception {
        HttpRequest.Builder builder = HttpRequest.newBuilder()
                .uri(URI.create(FIREBASE_URL + path))
                .header("Content-Type", "application/json; charset=UTF-8");

        if (body != null) {
            builder.method(method, HttpRequest.BodyPublishers.ofString(body, StandardCharsets.UTF_8));
        } else {
            builder.method(method, HttpRequest.BodyPublishers.noBody());
        }

        HttpResponse<String> response = client.send(builder.build(), HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
        if (response.statusCode() >= 400) {
            System.err.println("Firebase HTTP " + response.statusCode() + " (" + method + " " + path + "): " + response.body());
        }
        return response.body();
    }

    private static String extractStr(String json, String key, String def) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*\"([^\"]*)\"").matcher(json);
        return m.find() ? m.group(1) : def;
    }

    private static int extractInt(String json, String key, int def) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*(\\d+)").matcher(json);
        return m.find() ? Integer.parseInt(m.group(1)) : def;
    }

    private static double extractDouble(String json, String key, double def) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*(\\d+(?:\\.\\d+)?)").matcher(json);
        return m.find() ? Double.parseDouble(m.group(1)) : def;
    }
}
