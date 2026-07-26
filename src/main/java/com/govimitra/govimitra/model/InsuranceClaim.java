package com.govimitra.govimitra.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "insurance_claims")
public class InsuranceClaim {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    
    
    
    @OneToOne
    @JoinColumn(name = "contract_id", nullable = false)
    private ForwardContract contract;

    private double payoutAmount;

    @Enumerated(EnumType.STRING)
    private ClaimStatus claimStatus;

    private LocalDateTime filedDate;
    private String reason;

    
    private String claimDocumentNumber;

    
    private String claimDocumentPath;
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ForwardContract getContract() {
        return contract;
    }

    public void setContract(ForwardContract contract) {
        this.contract = contract;
    }

    public double getPayoutAmount() {
        return payoutAmount;
    }

    public void setPayoutAmount(double payoutAmount) {
        this.payoutAmount = payoutAmount;
    }

    public ClaimStatus getClaimStatus() {
        return claimStatus;
    }

    public void setClaimStatus(ClaimStatus claimStatus) {
        this.claimStatus = claimStatus;
    }

    public LocalDateTime getFiledDate() {
        return filedDate;
    }

    public void setFiledDate(LocalDateTime filedDate) {
        this.filedDate = filedDate;
    }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public String getClaimDocumentNumber() { return claimDocumentNumber; }
    public void setClaimDocumentNumber(String claimDocumentNumber) { this.claimDocumentNumber = claimDocumentNumber; }

    public String getClaimDocumentPath() { return claimDocumentPath; }
    public void setClaimDocumentPath(String claimDocumentPath) { this.claimDocumentPath = claimDocumentPath; }
}