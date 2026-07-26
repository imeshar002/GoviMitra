package com.govimitra.govimitra.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;


@Entity
@Table(name = "farmers")
public class Farmer extends User {

    private String district;
    private double landExtentAcre;
    private String gnDivisionCode;
    private String phone;
    private String bio;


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
