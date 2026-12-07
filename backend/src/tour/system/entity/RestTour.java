package tour.system.entity;
public class RestTour extends TourPackage {
    public RestTour(int id, String title, String country, String transport, String meals,
                  int durationDays, double price, double rating, String imageUrl, String description) {
        super(id, title, country, "Відпочинок", transport, meals, durationDays, price, rating, imageUrl, description);
    }
}
