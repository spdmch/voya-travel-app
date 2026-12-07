package tour.system.entity;
public class ExcursionTour extends TourPackage {
    public ExcursionTour(int id, String title, String country, String transport, String meals,
                  int durationDays, double price, double rating, String imageUrl, String description) {
        super(id, title, country, "Екскурсії", transport, meals, durationDays, price, rating, imageUrl, description);
    }
}
