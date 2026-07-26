package com.govimitra.govimitra.dto;

import com.govimitra.govimitra.model.CropListing;
import com.govimitra.govimitra.model.CropStatus;
import java.time.LocalDate;

public class CropListingDTO {
    private Long id;
    private String cropName;
    private double expectedYieldKg;
    private double targetPricePerKg;
    private LocalDate harvestDate;
    private String description;
    private String cropType;
    private String cropStatus;
    private FarmerDTO farmer;

    public CropListingDTO() {}

    public static CropListingDTO fromEntity(CropListing listing) {
        if (listing == null) return null;
        CropListingDTO dto = new CropListingDTO();
        dto.id = listing.getId();
        dto.cropName = listing.getCropName();
        dto.expectedYieldKg = listing.getExpectedYieldKg();
        dto.targetPricePerKg = listing.getTargetPricePerKg();
        dto.harvestDate = listing.getHarvestDate();
        dto.description = listing.getDescription();
        dto.cropType = listing.getCropType();
        dto.cropStatus = listing.getCropStatus() != null ? listing.getCropStatus().name() : null;
        dto.farmer = FarmerDTO.fromEntity(listing.getFarmer());
        return dto;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCropName() { return cropName; }
    public void setCropName(String cropName) { this.cropName = cropName; }

    public double getExpectedYieldKg() { return expectedYieldKg; }
    public void setExpectedYieldKg(double expectedYieldKg) { this.expectedYieldKg = expectedYieldKg; }

    public double getTargetPricePerKg() { return targetPricePerKg; }
    public void setTargetPricePerKg(double targetPricePerKg) { this.targetPricePerKg = targetPricePerKg; }

    public LocalDate getHarvestDate() { return harvestDate; }
    public void setHarvestDate(LocalDate harvestDate) { this.harvestDate = harvestDate; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getCropType() { return cropType; }
    public void setCropType(String cropType) { this.cropType = cropType; }

    public String getCropStatus() { return cropStatus; }
    public void setCropStatus(String cropStatus) { this.cropStatus = cropStatus; }

    public FarmerDTO getFarmer() { return farmer; }
    public void setFarmer(FarmerDTO farmer) { this.farmer = farmer; }
}