package tour.system.entity;

public class TourPackage {
    protected int id;
    protected String title;
    protected String country;
    protected String category;
    protected String transport;
    protected String meals;
    protected int durationDays;
    protected double price;
    protected double rating;
    protected String imageUrl;
    protected String description;

    public TourPackage(int id, String title, String country, String category, String transport,
                       String meals, int durationDays, double price, double rating, String imageUrl, String description) {
        this.id = id;
        this.title = title;
        this.country = country;
        this.category = category;
        this.transport = transport;
        this.meals = meals;
        this.durationDays = durationDays;
        this.price = price;
        this.rating = rating;
        this.imageUrl = imageUrl;
        this.description = description;
    }

    public int getId() { return id; }
    public String getTitle() { return title; }
    public String getCountry() { return country; }
    public String getCategory() { return category; }
    public String getTransport() { return transport; }
    public String getMeals() { return meals; }
    public int getDurationDays() { return durationDays; }
    public double getPrice() { return price; }
    public double getRating() { return rating; }
    public String getImageUrl() { return imageUrl; }
    public String getDescription() { return description; }

    public String toJson() {
        return String.format(java.util.Locale.US,
            "{\"id\":%d,\"title\":\"%s\",\"country\":\"%s\",\"category\":\"%s\"," +
            "\"transport\":\"%s\",\"meals\":\"%s\",\"durationDays\":%d,\"price\":%.2f," +
            "\"rating\":%.1f,\"imageUrl\":\"%s\",\"description\":\"%s\"}",
            id, escape(title), escape(country), escape(category),
            escape(transport), escape(meals), durationDays, price,
            rating, escape(imageUrl), escape(description)
        );
    }

    protected String escape(String s) {
        if (s == null) return "";
        return s.replace("\"", "\\\"").replace("\n", " ");
    }
}
