package com.govimitra.govimitra.dto;

import com.govimitra.govimitra.model.Farmer;


public class FarmerDTO {

    private Long id;
    private String name;
    private String email;
    private String district;
    private double landExtentAcre;
    private String gnDivisionCode;
    private String phone;
    private String bio;

    public FarmerDTO() {}

    public static FarmerDTO fromEntity(Farmer farmer) {
        if (farmer == null) return null;
        FarmerDTO dto = new FarmerDTO();
        dto.id = farmer.getId();
        dto.name = farmer.getName();
        dto.email = farmer.getEmail();
        dto.district = farmer.getDistrict();
        dto.landExtentAcre = farmer.getLandExtentAcre();
        dto.gnDivisionCode = farmer.getGnDivisionCode();
        dto.phone = farmer.getPhone();
        dto.bio = farmer.getBio();
        return dto;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district; }

    public double getLandExtentAcre() { return landExtentAcre; }
    public void setLandExtentAcre(double landExtentAcre) { this.landExtentAcre = landExtentAcre; }

    public String getGnDivisionCode() { return gnDivisionCode; }
    public void setGnDivisionCode(String gnDivisionCode) { this.gnDivisionCode = gnDivisionCode; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
}