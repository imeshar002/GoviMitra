package com.govimitra.govimitra.dto;

import com.govimitra.govimitra.model.ContractStatus;
import com.govimitra.govimitra.model.ForwardContract;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class ForwardContractDTO {

    private Long id;
    private double agreedPricePerKg;
    private ContractStatus contractStatus;
    private LocalDate signedDate;
    private LocalDateTime deliveryConfirmedAt;
    private String contractDocumentNumber;
    private String contractDocumentPath;
    private FarmerDTO farmer;
    private BuyerDTO buyer;
    private CropListingDTO cropListing;

    public ForwardContractDTO() {}

    public static ForwardContractDTO fromEntity(ForwardContract contract) {
        if (contract == null) return null;
        ForwardContractDTO dto = new ForwardContractDTO();
        dto.id = contract.getId();
        dto.agreedPricePerKg = contract.getAgreedPricePerKg();
        dto.contractStatus = contract.getContractStatus();
        dto.signedDate = contract.getSignedDate();
        dto.deliveryConfirmedAt = contract.getDeliveryConfirmedAt();
        dto.contractDocumentNumber = contract.getContractDocumentNumber();
        dto.contractDocumentPath = contract.getContractDocumentPath();
        dto.farmer = FarmerDTO.fromEntity(contract.getFarmer());
        dto.buyer = BuyerDTO.fromEntity(contract.getBuyer());
        dto.cropListing = CropListingDTO.fromEntity(contract.getCropListing());
        return dto;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public double getAgreedPricePerKg() { return agreedPricePerKg; }
    public void setAgreedPricePerKg(double agreedPricePerKg) { this.agreedPricePerKg = agreedPricePerKg; }

    public ContractStatus getContractStatus() { return contractStatus; }
    public void setContractStatus(ContractStatus contractStatus) { this.contractStatus = contractStatus; }

    public LocalDate getSignedDate() { return signedDate; }
    public void setSignedDate(LocalDate signedDate) { this.signedDate = signedDate; }

    public LocalDateTime getDeliveryConfirmedAt() { return deliveryConfirmedAt; }
    public void setDeliveryConfirmedAt(LocalDateTime deliveryConfirmedAt) { this.deliveryConfirmedAt = deliveryConfirmedAt; }

    public String getContractDocumentNumber() { return contractDocumentNumber; }
    public void setContractDocumentNumber(String contractDocumentNumber) { this.contractDocumentNumber = contractDocumentNumber; }

    public String getContractDocumentPath() { return contractDocumentPath; }
    public void setContractDocumentPath(String contractDocumentPath) { this.contractDocumentPath = contractDocumentPath; }

    public FarmerDTO getFarmer() { return farmer; }
    public void setFarmer(FarmerDTO farmer) { this.farmer = farmer; }

    public BuyerDTO getBuyer() { return buyer; }
    public void setBuyer(BuyerDTO buyer) { this.buyer = buyer; }

    public CropListingDTO getCropListing() { return cropListing; }
    public void setCropListing(CropListingDTO cropListing) { this.cropListing = cropListing; }
}