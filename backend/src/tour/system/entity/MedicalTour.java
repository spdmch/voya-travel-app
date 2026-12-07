package tour.system.entity;
public class MedicalTour extends TourPackage {
    public MedicalTour(int id, String title, String country, String transport, String meals,
                  int durationDays, double price, double rating, String imageUrl, String description) {
        super(id, title, country, "Оздоровлення", transport, meals, durationDays, price, rating, imageUrl, description);
    }
}
