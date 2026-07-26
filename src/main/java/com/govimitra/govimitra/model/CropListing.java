package com.govimitra.govimitra.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

@Entity
@Table(name = "crop_listings")
public class CropListing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Crop name is required")
    private String cropName;

    @Positive(message = "Expected yield must be greater than 0")
    private double expectedYieldKg;

    @Positive(message = "Target price must be greater than 0")
    private double targetPricePerKg;

    @NotNull(message = "Harvest date is required")
    private LocalDate harvestDate;

    private String description;

    @Enumerated(EnumType.STRING)
    private CropStatus cropStatus = CropStatus.LISTED;

    private String cropType = "PRE_HARVEST";

    @ManyToOne
    @JoinColumn(name = "farmer_id", nullable = false)
    private Farmer farmer;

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

    public CropStatus getCropStatus() { return cropStatus; }
    public void setCropStatus(CropStatus cropStatus) { this.cropStatus = cropStatus; }

    public String getCropType() { return cropType; }
    public void setCropType(String cropType) { this.cropType = cropType; }

    public Farmer getFarmer() { return farmer; }
    public void setFarmer(Farmer farmer) { this.farmer = farmer; }
}
