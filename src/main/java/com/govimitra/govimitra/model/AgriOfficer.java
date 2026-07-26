package com.govimitra.govimitra.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "agri_officers")
public class AgriOfficer extends User {

    private String gnDivisionCode;
    private String gnDivisionName;
    private String officerBadgeNumber;

    public String getGnDivisionCode() { return gnDivisionCode; }
    public void setGnDivisionCode(String gnDivisionCode) { this.gnDivisionCode = gnDivisionCode; }

    public String getGnDivisionName() { return gnDivisionName; }
    public void setGnDivisionName(String gnDivisionName) { this.gnDivisionName = gnDivisionName; }

    public String getOfficerBadgeNumber() { return officerBadgeNumber; }
    public void setOfficerBadgeNumber(String officerBadgeNumber) { this.officerBadgeNumber = officerBadgeNumber; }
}
