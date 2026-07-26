package com.govimitra.govimitra.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "forward_contracts")
public class ForwardContract {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double agreedPricePerKg;

    @Enumerated(EnumType.STRING)
    private ContractStatus contractStatus;

    private LocalDate signedDate;

    
    
    private String contractDocumentNumber;

    
    
    private String contractDocumentPath;

    
    private LocalDateTime deliveryConfirmedAt;

    
    @ManyToOne
    @JoinColumn(name = "farmer_id",nullable = false)
    private Farmer farmer;
    
    @ManyToOne
    @JoinColumn(name = "buyer_id",nullable = false)
    private Buyer buyer;
    
    @OneToOne
    @JoinColumn(name = "crop_listing_id", nullable = false)
    private CropListing cropListing;
    
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public double getAgreedPricePerKg() {
        return agreedPricePerKg;
    }
    public void setAgreedPricePerKg (double agreedPricePerKg){
        this.agreedPricePerKg=agreedPricePerKg;
    }

    public ContractStatus getContractStatus() {
        return contractStatus;
    }

    public void setContractStatus(ContractStatus contractStatus) {
        this.contractStatus = contractStatus;
    }

    public LocalDate getSignedDate() {
        return signedDate;
    }

    public void setSignedDate(LocalDate signedDate) {
        this.signedDate = signedDate;
    }

    public Farmer getFarmer() { return farmer; }
    public void setFarmer(Farmer farmer) { this.farmer = farmer; }

    public Buyer getBuyer() { return buyer; }
    public void setBuyer(Buyer buyer) { this.buyer = buyer; }

    public CropListing getCropListing() { return cropListing; }
    public void setCropListing(CropListing cropListing) { this.cropListing = cropListing; }

    public String getContractDocumentNumber() { return contractDocumentNumber; }
    public void setContractDocumentNumber(String contractDocumentNumber) { this.contractDocumentNumber = contractDocumentNumber; }

    public String getContractDocumentPath() { return contractDocumentPath; }
    public void setContractDocumentPath(String contractDocumentPath) { this.contractDocumentPath = contractDocumentPath; }

    public LocalDateTime getDeliveryConfirmedAt() { return deliveryConfirmedAt; }
    public void setDeliveryConfirmedAt(LocalDateTime deliveryConfirmedAt) { this.deliveryConfirmedAt = deliveryConfirmedAt; }
}
