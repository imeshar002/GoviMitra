package com.govimitra.govimitra.service;

import com.govimitra.govimitra.config.PdfGenerator;
import com.govimitra.govimitra.dto.CreateContractRequestDTO;
import com.govimitra.govimitra.exception.DuplicateResourceException;
import com.govimitra.govimitra.exception.InvalidStateTransitionException;
import com.govimitra.govimitra.exception.ResourceNotFoundException;
import com.govimitra.govimitra.model.*;
import com.govimitra.govimitra.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.FileOutputStream;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ContractService {

    @Autowired private ForwardContractRepository contractRepository;
    @Autowired private FarmerRepository farmerRepository;
    @Autowired private BuyerRepository buyerRepository;
    @Autowired private CropListingRepository cropListingRepository;
    @Autowired private InsuranceService insuranceService;
    @Autowired private PdfGenerator pdfGenerator;

    private static final String CONTRACT_STORAGE_DIR = "src/main/resources/static/contracts/";

    public List<ForwardContract> getContractsForFarmer(Long farmerId) {
        return contractRepository.findByFarmerId(farmerId);
    }

    public List<ForwardContract> getContractsForBuyer(Long buyerId) {
        return contractRepository.findByBuyerId(buyerId);
    }

    public ForwardContract createContract(CreateContractRequestDTO request) {
        Farmer farmer = farmerRepository.findById(request.getFarmerId())
                .orElseThrow(() -> new ResourceNotFoundException("Farmer not found: " + request.getFarmerId()));

        Buyer buyer = buyerRepository.findById(request.getBuyerId())
                .orElseThrow(() -> new ResourceNotFoundException("Buyer not found: " + request.getBuyerId()));

        
        if (!buyer.isVerified()) {
            throw new IllegalStateException("Buyer account is not yet verified by an Agriculture Officer.");
        }

        CropListing cropListing = cropListingRepository.findById(request.getCropListingId())
                .orElseThrow(() -> new ResourceNotFoundException("Crop listing not found: " + request.getCropListingId()));

        contractRepository.findByCropListingId(cropListing.getId()).ifPresent(existing -> {
            throw new DuplicateResourceException(
                    "This crop listing already has a contract (id: " + existing.getId()
                            + ", status: " + existing.getContractStatus() + ")");
        });

        ForwardContract contract = new ForwardContract();
        contract.setFarmer(farmer);
        contract.setBuyer(buyer);
        contract.setCropListing(cropListing);
        contract.setAgreedPricePerKg(request.getAgreedPricePerKg());
        contract.setContractStatus(ContractStatus.PENDING);

        return contractRepository.save(contract);
    }

    public ForwardContract signContract(Long contractId) {
        ForwardContract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new ResourceNotFoundException("Contract not found: " + contractId));

        if (!contract.getContractStatus().canTransitionTo(ContractStatus.SIGNED)) {
            throw new InvalidStateTransitionException(
                    "Cannot sign a contract that is currently " + contract.getContractStatus());
        }

        contract.setContractStatus(ContractStatus.SIGNED);
        contract.setSignedDate(LocalDate.now());

        
        String docNumber = generateDocumentNumber("GM-CONTRACT", contractId);
        contract.setContractDocumentNumber(docNumber);

        
        CropListing listing = contract.getCropListing();
        listing.setCropStatus(CropStatus.CONTRACTED);
        cropListingRepository.save(listing);

        
        ForwardContract saved = contractRepository.save(contract);

        
        try {
            byte[] pdfBytes = pdfGenerator.generate(saved);
            String fileName = docNumber + ".pdf";
            savePdfToDisk(pdfBytes, CONTRACT_STORAGE_DIR, fileName);
            saved.setContractDocumentPath("/contracts/" + fileName);
            saved = contractRepository.save(saved);
        } catch (Exception e) {
            
            
            System.err.println("WARNING: PDF generation failed for contract " + contractId + ": " + e.getMessage());
        }

        return saved;
    }
    
    public ForwardContract confirmDelivery(Long contractId) {
        ForwardContract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new ResourceNotFoundException("Contract not found: " + contractId));

        if (!contract.getContractStatus().canTransitionTo(ContractStatus.DELIVERED)) {
            throw new InvalidStateTransitionException(
                    "Cannot confirm delivery on a contract that is currently " + contract.getContractStatus());
        }

        contract.setContractStatus(ContractStatus.DELIVERED);
        contract.setDeliveryConfirmedAt(LocalDateTime.now());
        return contractRepository.save(contract);
    }

    public ForwardContract triggerForceMajeure(Long contractId) {
        ForwardContract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new ResourceNotFoundException("Contract not found: " + contractId));

        if (!contract.getContractStatus().canTransitionTo(ContractStatus.FORCE_MAJEURE)) {
            throw new InvalidStateTransitionException(
                    "Cannot declare force majeure on a contract that is currently " + contract.getContractStatus());
        }

        contract.setContractStatus(ContractStatus.FORCE_MAJEURE);
        ForwardContract saved = contractRepository.save(contract);

        
        
        insuranceService.fileClaim(saved);

        return saved;
    }
    private String generateDocumentNumber(String prefix, Long id) {
        return prefix + "-" + LocalDate.now().getYear() + "-" + String.format("%05d", id);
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