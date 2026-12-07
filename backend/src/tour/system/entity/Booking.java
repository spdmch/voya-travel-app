package tour.system.entity;

public class Booking {
    private String id;
    private int tourId;
    private String tourTitle;
    private String country;
    private String customerName;
    private String customerEmail;
    private String startDate;
    private int guests;
    private boolean insurance;
    private double totalPrice;
    private String status;

    public Booking(String id, int tourId, String tourTitle, String country, String customerName,
                   String customerEmail, String startDate, int guests, boolean insurance, double totalPrice, String status) {
        this.id = id;
        this.tourId = tourId;
        this.tourTitle = tourTitle;
        this.country = country;
        this.customerName = customerName;
        this.customerEmail = customerEmail;
        this.startDate = startDate;
        this.guests = guests;
        this.insurance = insurance;
        this.totalPrice = totalPrice;
        this.status = status;
    }

    public String getId() { return id; }
    public String getCustomerEmail() { return customerEmail; }
    public void setStatus(String status) { this.status = status; }

    public String toJson() {
        return String.format(java.util.Locale.US,
            "{\"id\":\"%s\",\"tourId\":%d,\"tourTitle\":\"%s\",\"country\":\"%s\"," +
            "\"customerName\":\"%s\",\"customerEmail\":\"%s\",\"startDate\":\"%s\"," +
            "\"guests\":%d,\"insurance\":%b,\"totalPrice\":%.2f,\"status\":\"%s\"}",
            id, tourId, escape(tourTitle), escape(country),
            escape(customerName), escape(customerEmail), escape(startDate),
            guests, insurance, totalPrice, escape(status)
        );
    }

    private String escape(String s) {
        if (s == null) return "";
        return s.replace("\"", "\\\"").replace("\n", " ");
    }
}
