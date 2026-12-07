package tour.system.entity;
public class CruiseTour extends TourPackage {
    public CruiseTour(int id, String title, String country, String transport, String meals,
                  int durationDays, double price, double rating, String imageUrl, String description) {
        super(id, title, country, "Круїзи", transport, meals, durationDays, price, rating, imageUrl, description);
    }
}
