package tour.system.entity;
public class ShoppingTour extends TourPackage {
    public ShoppingTour(int id, String title, String country, String transport, String meals,
                  int durationDays, double price, double rating, String imageUrl, String description) {
        super(id, title, country, "Шопінг", transport, meals, durationDays, price, rating, imageUrl, description);
    }
}
