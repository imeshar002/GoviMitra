package com.govimitra.govimitra.dto;

import jakarta.validation.constraints.*;

public class RegisterFarmerRequestDTO {

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be a valid email address")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    @NotBlank(message = "District is required")
    private String district;

    @Positive(message = "Land extent must be greater than 0")
    private double landExtentAcre;

    private String gnDivisionCode;
    private String phone;
    private String bio;

    public RegisterFarmerRequestDTO() {}

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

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