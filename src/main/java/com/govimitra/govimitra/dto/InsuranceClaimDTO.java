package com.govimitra.govimitra.dto;

import com.govimitra.govimitra.model.ClaimStatus;
import com.govimitra.govimitra.model.InsuranceClaim;
import java.time.LocalDateTime;

public class InsuranceClaimDTO {
    private Long id;
    private Long contractId; 
    private double payoutAmount;
    private ClaimStatus claimStatus;
    private LocalDateTime filedDate;
    private String reason;

    public InsuranceClaimDTO() {
    }

    public static InsuranceClaimDTO fromEntity(InsuranceClaim claim) {
        if (claim == null) {
            return null;
        }
        InsuranceClaimDTO dto = new InsuranceClaimDTO();
        dto.id = claim.getId();
        dto.contractId = claim.getContract().getId();
        dto.payoutAmount = claim.getPayoutAmount();
        dto.claimStatus = claim.getClaimStatus();
        dto.filedDate = claim.getFiledDate();
        dto.reason = claim.getReason();
        return dto;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getContractId() {
        return contractId;
    }

    public void setContractId(Long contractId) {
        this.contractId = contractId;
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

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }
}