package com.govimitra.govimitra.service;

import com.govimitra.govimitra.exception.InvalidStateTransitionException;
import com.govimitra.govimitra.exception.ResourceNotFoundException;
import com.govimitra.govimitra.model.CropListing;
import com.govimitra.govimitra.model.CropStatus;
import com.govimitra.govimitra.repository.CropListingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class CropService {

    @Autowired private CropListingRepository cropListingRepository;

    public CropListing saveCropListing(CropListing listing) {
        listing.setCropStatus(CropStatus.LISTED); 
        return cropListingRepository.save(listing);
    }

    public List<CropListing> getPreHarvestListings() {
        return cropListingRepository.findByCropTypeAndCropStatus("PRE_HARVEST", CropStatus.LISTED);
    }

    public List<CropListing> getPostHarvestListings() {
        return cropListingRepository.findByCropTypeAndCropStatus("POST_HARVEST", CropStatus.LISTED);
    }

    
    public List<CropListing> getFlashSaleListings() {
        LocalDate today = LocalDate.now();
        return cropListingRepository.findFlashSaleListings(today, today.plusDays(3));
    }

    
    public List<CropListing> getCropsForFarmer(Long farmerId) {
        return cropListingRepository.findByFarmerId(farmerId);
    }

    
    public List<CropListing> getExpiredListingsForFarmer(Long farmerId) {
        return cropListingRepository.findExpiredListingsByFarmer(farmerId, LocalDate.now());
    }

    
    public CropListing markAsHarvested(Long cropId, Long farmerId) {
        CropListing crop = cropListingRepository.findById(cropId)
                .orElseThrow(() -> new ResourceNotFoundException("Crop listing not found: " + cropId));

        
        if (!crop.getFarmer().getId().equals(farmerId)) {
            throw new IllegalArgumentException("You can only update your own crop listings.");
        }

        
        if (!crop.getCropStatus().canTransitionTo(CropStatus.HARVESTED)) {
            throw new InvalidStateTransitionException(
                    "Cannot mark as harvested — current status: " + crop.getCropStatus());
        }

        crop.setCropStatus(CropStatus.HARVESTED);
        crop.setCropType("POST_HARVEST");
        return cropListingRepository.save(crop);
    }

    
    public double calculateRescuePrice(Long cropListingId) {
        CropListing crop = cropListingRepository.findById(cropListingId)
                .orElseThrow(() -> new ResourceNotFoundException("Crop listing not found: " + cropListingId));

        long daysLeft = ChronoUnit.DAYS.between(LocalDate.now(), crop.getHarvestDate());
        double basePrice = crop.getTargetPricePerKg();
        if (daysLeft <= 3 && daysLeft >= 0) {
            return basePrice * 0.60; 
        }
        return basePrice;
    }
}