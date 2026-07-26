package com.govimitra.govimitra.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;


public class CreateContractRequestDTO {
    @NotNull(message = "farmerId is required")
    private Long farmerId;

    @NotNull(message = "buyerId is required")
    private Long buyerId;

    @NotNull(message = "cropListingId is required")
    private Long cropListingId;

    @Positive(message = "Agreed price per kg must be greater than 0")
    private double agreedPricePerKg;

    public CreateContractRequestDTO() {
    }

    
    public Long getFarmerId() {
        return farmerId;
    }

    public void setFarmerId(Long farmerId) {
        this.farmerId = farmerId;
    }

    public Long getBuyerId() {
        return buyerId;
    }

    public void setBuyerId(Long buyerId) {
        this.buyerId = buyerId;
    }

    public Long getCropListingId() {
        return cropListingId;
    }

    public void setCropListingId(Long cropListingId) {
        this.cropListingId = cropListingId;
    }

    public double getAgreedPricePerKg() {
        return agreedPricePerKg;
    }

    public void setAgreedPricePerKg(double agreedPricePerKg) {
        this.agreedPricePerKg = agreedPricePerKg;
    }
}