package tour.system.entity;

public class User {
    private String id;
    private String name;
    private String email;
    private String password;
    private String phone;
    private String tier;
    private int bonusMiles;
    private String role;
    private String avatarUrl;

    public User(String id, String name, String email, String password, String phone,
                String tier, int bonusMiles, String role, String avatarUrl) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.tier = tier;
        this.bonusMiles = bonusMiles;
        this.role = (role == null || role.isEmpty()) ? "user" : role;
        this.avatarUrl = (avatarUrl == null) ? "" : avatarUrl;
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
    public String getPhone() { return phone; }
    public String getTier() { return tier; }
    public int getBonusMiles() { return bonusMiles; }
    public String getRole() { return role; }
    public String getAvatarUrl() { return avatarUrl; }

    public void setName(String name) { this.name = name; }
    public void setPhone(String phone) { this.phone = phone; }
    public void setBonusMiles(int bonusMiles) { this.bonusMiles = bonusMiles; }
    public void setRole(String role) { this.role = role; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }

    public String toJsonWithPassword() {
        return String.format(
            "{\"id\":\"%s\",\"name\":\"%s\",\"email\":\"%s\",\"password\":\"%s\",\"phone\":\"%s\",\"tier\":\"%s\",\"bonusMiles\":%d,\"role\":\"%s\",\"avatarUrl\":\"%s\"}",
            escape(id), escape(name), escape(email), escape(password), escape(phone),
            escape(tier), bonusMiles, escape(role), escape(avatarUrl)
        );
    }

    public String toPublicJson() {
        return String.format(
            "{\"id\":\"%s\",\"name\":\"%s\",\"email\":\"%s\",\"phone\":\"%s\",\"tier\":\"%s\",\"bonusMiles\":%d,\"role\":\"%s\",\"avatarUrl\":\"%s\"}",
            escape(id), escape(name), escape(email), escape(phone),
            escape(tier), bonusMiles, escape(role), escape(avatarUrl)
        );
    }

    private String escape(String s) {
        if (s == null) return "";
        return s.replace("\"", "\\\"").replace("\n", " ");
    }
}
