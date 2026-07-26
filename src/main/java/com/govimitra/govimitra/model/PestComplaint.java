package com.govimitra.govimitra.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;


@Entity
@Table(name = "pest_complaints")
public class PestComplaint {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    
    @ManyToOne
    @JoinColumn(name = "farmer_id", nullable = false)
    private Farmer farmer;

    private String gnDivisionCode;  
    private String pestType;        
    private String description;     
    private LocalDateTime reportedAt;

    @Enumerated(EnumType.STRING)
    private PestComplaintStatus status;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Farmer getFarmer() { return farmer; }
    public void setFarmer(Farmer farmer) { this.farmer = farmer; }

    public String getGnDivisionCode() { return gnDivisionCode; }
    public void setGnDivisionCode(String gnDivisionCode) { this.gnDivisionCode = gnDivisionCode; }

    public String getPestType() { return pestType; }
    public void setPestType(String pestType) { this.pestType = pestType; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDateTime getReportedAt() { return reportedAt; }
    public void setReportedAt(LocalDateTime reportedAt) { this.reportedAt = reportedAt; }

    public PestComplaintStatus getStatus() { return status; }
    public void setStatus(PestComplaintStatus status) { this.status = status; }
}
