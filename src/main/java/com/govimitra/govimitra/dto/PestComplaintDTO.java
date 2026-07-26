package com.govimitra.govimitra.dto;

import com.govimitra.govimitra.model.PestComplaint;
import java.time.LocalDateTime;

public class PestComplaintDTO {

    private Long id;
    private Long farmerId;
    private String farmerName;
    private String gnDivisionCode;
    private String pestType;
    private String description;
    private String status;
    private LocalDateTime reportedAt;

    public static PestComplaintDTO fromEntity(PestComplaint complaint) {
        PestComplaintDTO dto = new PestComplaintDTO();
        dto.id = complaint.getId();
        dto.farmerId = complaint.getFarmer().getId();
        dto.farmerName = complaint.getFarmer().getName();
        dto.gnDivisionCode = complaint.getGnDivisionCode();
        dto.pestType = complaint.getPestType();
        dto.description = complaint.getDescription();
        dto.status = complaint.getStatus().name();
        dto.reportedAt = complaint.getReportedAt();
        return dto;
    }

    public Long getId() { return id; }
    public Long getFarmerId() { return farmerId; }
    public String getFarmerName() { return farmerName; }
    public String getGnDivisionCode() { return gnDivisionCode; }
    public String getPestType() { return pestType; }
    public String getDescription() { return description; }
    public String getStatus() { return status; }
    public LocalDateTime getReportedAt() { return reportedAt; }
}
