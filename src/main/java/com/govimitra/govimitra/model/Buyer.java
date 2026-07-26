package com.govimitra.govimitra.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "buyers")
public class Buyer extends User {

    private String companyRegNumber;
    private String organizationName;
    private String phone;
    private String bio;
    private String website;

    private boolean isVerified = false;
    private Long verifiedByOfficerId;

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

    public boolean isVerified() { return isVerified; }
    public void setVerified(boolean verified) { isVerified = verified; }

    public Long getVerifiedByOfficerId() { return verifiedByOfficerId; }
    public void setVerifiedByOfficerId(Long verifiedByOfficerId) { this.verifiedByOfficerId = verifiedByOfficerId; }
}
