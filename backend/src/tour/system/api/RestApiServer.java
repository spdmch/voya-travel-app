package tour.system.api;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import tour.system.db.FirebaseDB;
import tour.system.entity.Booking;
import tour.system.entity.TourPackage;
import tour.system.entity.User;

public class RestApiServer {
    private static final Pattern EMAIL_PATTERN =
            Pattern.compile("^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$");
    private static final Map<String, Integer> PENDING_REFERRALS = new ConcurrentHashMap<>();

    public static void main(String[] args) throws IOException {
        String portEnv = System.getenv("PORT");
        int port = (portEnv != null && !portEnv.isEmpty()) ? Integer.parseInt(portEnv) : 8080;

        FirebaseDB.initializeDefaults();
        HttpServer server = HttpServer.create(new InetSocketAddress("0.0.0.0", port), 0);

        // 1. TOURS (GET all, POST create/update, DELETE by id)
        server.createContext("/api/tours", exchange -> {
            addCors(exchange);
            String method = exchange.getRequestMethod();
            if ("OPTIONS".equalsIgnoreCase(method)) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }
            if ("GET".equalsIgnoreCase(method)) {
                List<TourPackage> tours = FirebaseDB.getTours();
                String json = "[" + tours.stream().map(TourPackage::toJson).collect(Collectors.joining(",")) + "]";
                sendJson(exchange, 200, json);
            } else if ("POST".equalsIgnoreCase(method)) {
                String body = readBody(exchange);
                List<TourPackage> existing = FirebaseDB.getTours();
                int reqId = extractInt(body, "id", 0);
                int id = reqId > 0 ? reqId : existing.stream().mapToInt(TourPackage::getId).max().orElse(0) + 1;

                String title = extractStr(body, "title", "Новий тур");
                String country = extractStr(body, "country", "Європа");
                String category = extractStr(body, "category", "Відпочинок");
                String transport = extractStr(body, "transport", "Авіапереліт");
                String meals = extractStr(body, "meals", "Сніданки (BB)");
                int durationDays = extractInt(body, "durationDays", 7);
                double price = extractDouble(body, "price", 1200.0);
                double rating = extractDouble(body, "rating", 4.9);
                String imageUrl = extractStr(body, "imageUrl",
                        "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1000&q=80");
                String description = extractStr(body, "description", "Авторська подорож від VOYA.");

                TourPackage tour = new TourPackage(id, title, country, category, transport, meals,
                        durationDays, price, rating, imageUrl, description);
                FirebaseDB.saveTour(tour);
                sendJson(exchange, 200, tour.toJson());
            } else if ("DELETE".equalsIgnoreCase(method)) {
                String path = exchange.getRequestURI().getPath();
                String[] parts = path.split("/");
                try {
                    int tourId = Integer.parseInt(parts[parts.length - 1]);
                    boolean ok = FirebaseDB.deleteTour(tourId);
                    sendJson(exchange, ok ? 200 : 404, "{\"deleted\":" + ok + "}");
                } catch (NumberFormatException e) {
                    sendJson(exchange, 400, "{\"error\":\"Невірний ID туру\"}");
                }
            }
        });

        // 2. REGISTER NEW ACCOUNT
        server.createContext("/api/auth/register", exchange -> {
            addCors(exchange);
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }
            if ("POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                String body = readBody(exchange);
                String name = extractStr(body, "name", "").trim();
                String email = extractStr(body, "email", "").trim().toLowerCase();
                String password = extractStr(body, "password", "");
                String phone = extractStr(body, "phone", "").trim();
                String avatarUrl = extractStr(body, "avatarUrl", "").trim();
                String referralCode = extractStr(body, "referralCode", "").trim().toUpperCase();

                if (name.length() < 2) {
                    sendJson(exchange, 400, "{\"error\":\"Вкажіть коректне ім'я та прізвище\"}");
                    return;
                }
                if (!EMAIL_PATTERN.matcher(email).matches()) {
                    sendJson(exchange, 400, "{\"error\":\"Невірний формат email (приклад: name@gmail.com)\"}");
                    return;
                }
                String digitsOnly = phone.replaceAll("\\D", "");
                if (digitsOnly.length() < 10 || digitsOnly.length() > 12) {
                    sendJson(exchange, 400, "{\"error\":\"Номер телефону має містити від 10 до 12 цифр\"}");
                    return;
                }
                if (password.length() < 6) {
                    sendJson(exchange, 400, "{\"error\":\"Пароль має містити щонайменше 6 символів\"}");
                    return;
                }
                if (FirebaseDB.findUserByEmail(email) != null) {
                    sendJson(exchange, 409, "{\"error\":\"Акаунт з такою поштою вже існує\"}");
                    return;
                }

                String id = "USR-" + (1000 + new Random().nextInt(9000));
                String role = email.equals("admin@voya.travel") ? "admin" : "user";
                int startMiles = !referralCode.isEmpty() ? 1000 : 500;
                User newUser = new User(id, name, email, password, phone, "VOYA Member", startMiles, role, avatarUrl);
                FirebaseDB.saveUser(newUser);

                if (!referralCode.isEmpty()) {
                    String prefix = referralCode.replaceFirst("^VOYA-", "").replaceFirst("26$", "").toLowerCase();
                    if (!prefix.isEmpty()) {
                        PENDING_REFERRALS.merge(prefix, 500, Integer::sum);
                    }
                }

                sendJson(exchange, 201, newUser.toPublicJson());
            }
        });

        // 3. LOGIN
        server.createContext("/api/auth/login", exchange -> {
            addCors(exchange);
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }
            if ("POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                String body = readBody(exchange);
                String email = extractStr(body, "email", "").trim().toLowerCase();
                String password = extractStr(body, "password", "");

                if (!EMAIL_PATTERN.matcher(email).matches()) {
                    sendJson(exchange, 400, "{\"error\":\"Введіть коректну електронну пошту\"}");
                    return;
                }

                User found = FirebaseDB.findUserByEmail(email);
                if (found == null || !found.getPassword().equals(password)) {
                    sendJson(exchange, 401, "{\"error\":\"Невірний email або пароль\"}");
                    return;
                }
                sendJson(exchange, 200, found.toPublicJson());
            }
        });

        // 4. UPDATE USER PROFILE (including phone validation & avatarUrl)
        server.createContext("/api/users/update", exchange -> {
            addCors(exchange);
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }
            if ("POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                String body = readBody(exchange);
                String email = extractStr(body, "email", "").trim().toLowerCase();
                User existing = FirebaseDB.findUserByEmail(email);
                if (existing == null) {
                    sendJson(exchange, 404, "{\"error\":\"Користувача не знайдено\"}");
                    return;
                }
                String name = extractStr(body, "name", existing.getName()).trim();
                String phone = extractStr(body, "phone", existing.getPhone()).trim();
                String avatarUrl = extractStr(body, "avatarUrl", existing.getAvatarUrl()).trim();
                int miles = extractInt(body, "bonusMiles", existing.getBonusMiles());

                String digitsOnly = phone.replaceAll("\\D", "");
                if (digitsOnly.length() < 10 || digitsOnly.length() > 12) {
                    sendJson(exchange, 400, "{\"error\":\"Номер телефону має містити від 10 до 12 цифр\"}");
                    return;
                }

                existing.setName(name);
                existing.setPhone(phone);
                existing.setAvatarUrl(avatarUrl);
                existing.setBonusMiles(miles);
                FirebaseDB.saveUser(existing);
                sendJson(exchange, 200, existing.toPublicJson());
            }
        });

        // 5. REFERRALS (cross-device bonus miles for QR owner)
        server.createContext("/api/referrals", exchange -> {
            addCors(exchange);
            String method = exchange.getRequestMethod();
            if ("OPTIONS".equalsIgnoreCase(method)) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }
            String query = exchange.getRequestURI().getQuery();
            String prefix = "";
            if (query != null && query.contains("prefix=")) {
                for (String param : query.split("&")) {
                    if (param.startsWith("prefix=")) {
                        prefix = URLDecoder.decode(param.substring(7), StandardCharsets.UTF_8).toLowerCase();
                    }
                }
            }
            if ("POST".equalsIgnoreCase(method)) {
                if (!prefix.isEmpty()) {
                    PENDING_REFERRALS.merge(prefix, 500, Integer::sum);
                }
                sendJson(exchange, 200, "{\"ok\":true}");
            } else if ("GET".equalsIgnoreCase(method)) {
                int bonus = (!prefix.isEmpty() && PENDING_REFERRALS.containsKey(prefix))
                        ? PENDING_REFERRALS.remove(prefix) : 0;
                sendJson(exchange, 200, "{\"bonus\":" + bonus + "}");
            }
        });

        // 6. BOOKINGS
        server.createContext("/api/bookings", exchange -> {
            addCors(exchange);
            String method = exchange.getRequestMethod();
            if ("OPTIONS".equalsIgnoreCase(method)) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }
            if ("GET".equalsIgnoreCase(method)) {
                String query = exchange.getRequestURI().getQuery();
                String emailFilter = "";
                if (query != null && query.contains("email=")) {
                    for (String param : query.split("&")) {
                        if (param.startsWith("email=")) {
                            emailFilter = URLDecoder.decode(param.substring(6), StandardCharsets.UTF_8);
                        }
                    }
                }
                List<Booking> list = FirebaseDB.getBookings(emailFilter);
                String json = "[" + list.stream().map(Booking::toJson).collect(Collectors.joining(",")) + "]";
                sendJson(exchange, 200, json);
            } else if ("POST".equalsIgnoreCase(method)) {
                String body = readBody(exchange);
                String id = "VY-" + (1000 + new Random().nextInt(9000));
                int tourId = extractInt(body, "tourId", 1);
                String tourTitle = extractStr(body, "tourTitle", "Обраний тур");
                String country = extractStr(body, "country", "Європа");
                String customerName = extractStr(body, "customerName", "Мандрівник");
                String customerEmail = extractStr(body, "customerEmail", "");
                String startDate = extractStr(body, "startDate", "2026-07-10");
                int guests = extractInt(body, "guests", 2);
                boolean insurance = body.contains("\"insurance\":true");
                double totalPrice = extractDouble(body, "totalPrice", 1500.0);

                Booking booking = new Booking(id, tourId, tourTitle, country, customerName, customerEmail,
                        startDate, guests, insurance, totalPrice, "Підтверджено");
                FirebaseDB.addBooking(booking);

                User user = FirebaseDB.findUserByEmail(customerEmail);
                if (user != null) {
                    user.setBonusMiles(user.getBonusMiles() + (int) Math.round(totalPrice * 0.1));
                    FirebaseDB.saveUser(user);
                }

                sendJson(exchange, 201, booking.toJson());
            } else if ("DELETE".equalsIgnoreCase(method)) {
                String path = exchange.getRequestURI().getPath();
                String[] parts = path.split("/");
                String bookingId = parts[parts.length - 1];
                boolean ok = FirebaseDB.cancelBooking(bookingId);
                sendJson(exchange, ok ? 200 : 404, "{\"cancelled\":" + ok + "}");
            }
        });

        server.createContext("/api/reviews", exchange -> {
            addCors(exchange);
            String method = exchange.getRequestMethod();
            if ("OPTIONS".equalsIgnoreCase(method)) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }
            if ("GET".equalsIgnoreCase(method)) {
                String json = FirebaseDB.getReviewsJson();
                sendJson(exchange, 200, json);
            } else if ("POST".equalsIgnoreCase(method)) {
                String body = readBody(exchange);
                int tourId = extractInt(body, "tourId", 0);
                String reviewId = extractStr(body, "id", "rev-" + System.currentTimeMillis());
                if (tourId <= 0) {
                    sendJson(exchange, 400, "{\"error\":\"Missing tourId\"}");
                    return;
                }
                boolean ok = FirebaseDB.saveReview(tourId, reviewId, body);
                sendJson(exchange, ok ? 201 : 500, ok ? body : "{\"error\":\"Failed to save review\"}");
            } else {
                exchange.sendResponseHeaders(405, -1);
            }
        });

        server.setExecutor(null);
        server.start();
        System.out.println("====================================================");
        System.out.println("  VOYA Backend API + Firebase RTDB running on :" + port);
        System.out.println("====================================================");
    }

    private static String readBody(HttpExchange exchange) throws IOException {
        try (InputStream is = exchange.getRequestBody()) {
            return new String(is.readAllBytes(), StandardCharsets.UTF_8);
        }
    }

    private static void addCors(HttpExchange exchange) {
        exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
        exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type");
    }
private static void sendJson(HttpExchange exchange, int code, String response) throws IOException {
        byte[] bytes = response.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().add("Content-Type", "application/json; charset=UTF-8");
        exchange.sendResponseHeaders(code, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
    }

    private static String extractStr(String json, String key, String def) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*\"([^\"]*)\"").matcher(json);
        return m.find() ? m.group(1) : def;
    }

    private static int extractInt(String json, String key, int def) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*\"?(\\d+)\"?").matcher(json);
        return m.find() ? Integer.parseInt(m.group(1)) : def;
    }

    private static double extractDouble(String json, String key, double def) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*\"?(\\d+(?:\\.\\d+)?)\"?").matcher(json);
        return m.find() ? Double.parseDouble(m.group(1)) : def;
    }
}