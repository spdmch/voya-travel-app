package tour.system.db;

import tour.system.entity.*;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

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

                result.add(new TourPackage(id, title, country, category, transport, meals,
                        durationDays, price, rating, imageUrl, description));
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
            sendRequest("PATCH", "/bookings/" + id + ".json", "{\"status\":\"Скасовано\"}");
            return true;
        } catch (Exception e) {
            System.err.println("Помилка оновлення статусу у Firebase: " + e.getMessage());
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
