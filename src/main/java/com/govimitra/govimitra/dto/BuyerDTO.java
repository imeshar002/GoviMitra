package com.govimitra.govimitra.dto;

import com.govimitra.govimitra.model.Buyer;


public class BuyerDTO {
    private Long id;
    private String name;
    private String email;
    private String companyRegNumber;
    private String organizationName;
    private String phone;
    private String bio;
    private String website;
    private boolean verified;

    public BuyerDTO() {}

    public static BuyerDTO fromEntity(Buyer buyer) {
        if (buyer == null) return null;
        BuyerDTO dto = new BuyerDTO();
        dto.id = buyer.getId();
        dto.name = buyer.getName();
        dto.email = buyer.getEmail();
        dto.companyRegNumber = buyer.getCompanyRegNumber();
        dto.organizationName = buyer.getOrganizationName();
        dto.phone = buyer.getPhone();
        dto.bio = buyer.getBio();
        dto.website = buyer.getWebsite();
        dto.verified = buyer.isVerified();
        return dto;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getCompanyRegNumber() { return companyRegNumber; }
    public void setCompanyRegNumber(String companyRegNumber) { this.companyRegNumber = companyRegNumber; }

    public String getOrganizationName() { return organizationName; }
    public void setOrganizationName(String organizationName) { this.organizationName = organizationName; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public String getWebsite() { return website; }
    public void setWebsite(String website) { this.website = website; }

    public boolean isVerified() { return verified; }
    public void setVerified(boolean verified) { this.verified = verified; }
}