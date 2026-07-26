package com.govimitra.govimitra.controller;

import com.govimitra.govimitra.dto.CropListingDTO;
import com.govimitra.govimitra.dto.SensorReadingDTO;
import com.govimitra.govimitra.model.CropListing;
import com.govimitra.govimitra.service.CropService;
import com.govimitra.govimitra.service.SensorService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/market")
public class MarketplaceController {

    @Autowired
    private CropService cropService;
    @Autowired
    private SensorService sensorService;

    @GetMapping("/crops")
    public ResponseEntity<List<CropListingDTO>> getPreHarvestCrops() {
        List<CropListingDTO> crops = cropService.getPreHarvestListings()
                .stream().map(CropListingDTO::fromEntity).collect(Collectors.toList());
        return ResponseEntity.ok(crops);
    }

    @GetMapping("/crops/harvested")
    public ResponseEntity<List<CropListingDTO>> getHarvestedCrops() {
        List<CropListingDTO> crops = cropService.getPostHarvestListings()
                .stream().map(CropListingDTO::fromEntity).collect(Collectors.toList());
        return ResponseEntity.ok(crops);
    }

    @GetMapping("/crops/flash")
    public ResponseEntity<List<CropListingDTO>> getFlashSaleCrops() {
        List<CropListingDTO> crops = cropService.getFlashSaleListings()
                .stream().map(CropListingDTO::fromEntity).collect(Collectors.toList());
        return ResponseEntity.ok(crops);
    }

    @GetMapping("/crops/farmer/{farmerId}")
    @PreAuthorize("hasRole('FARMER')")
    public ResponseEntity<List<CropListingDTO>> getFarmerCrops(@PathVariable Long farmerId) {
        List<CropListingDTO> crops = cropService.getCropsForFarmer(farmerId)
                .stream().map(CropListingDTO::fromEntity).collect(Collectors.toList());
        return ResponseEntity.ok(crops);
    }

    @PostMapping("/add")
    @PreAuthorize("hasRole('FARMER')")
    public ResponseEntity<CropListingDTO> createListing(@Valid @RequestBody CropListing listing) {
        CropListing saved = cropService.saveCropListing(listing);
        return ResponseEntity.ok(CropListingDTO.fromEntity(saved));
    }


    @PutMapping("/harvest/{id}")
    @PreAuthorize("hasRole('FARMER')")
    public ResponseEntity<CropListingDTO> markHarvested(@PathVariable Long id,
                                                        @RequestParam Long farmerId) {
        CropListing updated = cropService.markAsHarvested(id, farmerId);
        return ResponseEntity.ok(CropListingDTO.fromEntity(updated));
    }

    @GetMapping("/price/{id}")
    public ResponseEntity<Double> getRescuePrice(@PathVariable Long id) {
        return ResponseEntity.ok(cropService.calculateRescuePrice(id));
    }

}