package com.govimitra.govimitra.service;

import com.govimitra.govimitra.config.PdfGenerator;
import com.govimitra.govimitra.exception.DuplicateResourceException;
import com.govimitra.govimitra.exception.ResourceNotFoundException;
import com.govimitra.govimitra.model.*;
import com.govimitra.govimitra.repository.InsuranceClaimRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.FileOutputStream;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Service
public class InsuranceService {

    @Autowired private InsuranceClaimRepository insuranceClaimRepository;
    @Autowired private PdfGenerator pdfGenerator;

    private static final double BASELINE_PAYOUT_RATE = 0.5;
    private static final String CLAIM_STORAGE_DIR = "src/main/resources/static/claims/";

    
    public InsuranceClaim fileClaim(ForwardContract contract) {
        insuranceClaimRepository.findByContractId(contract.getId()).ifPresent(existingClaim -> {
            throw new DuplicateResourceException(
                    "A claim has already been filed for contract id: " + contract.getId());
        });

        double totalValue = contract.getAgreedPricePerKg()
                * contract.getCropListing().getExpectedYieldKg();
        double payout = totalValue * BASELINE_PAYOUT_RATE;

        InsuranceClaim claim = new InsuranceClaim();
        claim.setContract(contract);
        claim.setPayoutAmount(payout);
        claim.setClaimStatus(ClaimStatus.APPROVED);
        claim.setFiledDate(LocalDateTime.now());
        claim.setReason("FORCE_MAJEURE — Natural disaster declared. Farmer default penalties waived. "
                + "Baseline payout of 50% of total contract value issued to cover losses.");

        
        String docNumber = "GM-CLAIM-" + LocalDate.now().getYear()
                + "-" + String.format("%05d", contract.getId());
        claim.setClaimDocumentNumber(docNumber);

        InsuranceClaim saved = insuranceClaimRepository.save(claim);

        
        try {
            byte[] pdfBytes = pdfGenerator.generate(saved);
            String fileName = docNumber + ".pdf";
            savePdfToDisk(pdfBytes, CLAIM_STORAGE_DIR, fileName);
            saved.setClaimDocumentPath("/claims/" + fileName);
            saved = insuranceClaimRepository.save(saved);
        } catch (Exception e) {
            System.err.println("WARNING: Insurance PDF generation failed: " + e.getMessage());
        }

        System.out.println("LOG [INSURANCE]: Claim " + docNumber + " filed. Payout: Rs. " + payout);
        return saved;
    }

    public InsuranceClaim getClaimForContract(Long contractId) {
        return insuranceClaimRepository.findByContractId(contractId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No insurance claim found for contract id: " + contractId));
    }

    private void savePdfToDisk(byte[] pdfBytes, String dir, String fileName) throws Exception {
        File directory = new File(dir);
        if (!directory.exists()) {
            directory.mkdirs();
        }
        try (FileOutputStream fos = new FileOutputStream(new File(directory, fileName))) {
            fos.write(pdfBytes);
        }
    }
}