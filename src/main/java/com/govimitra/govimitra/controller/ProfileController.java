package com.govimitra.govimitra.controller;

import com.govimitra.govimitra.dto.*;
import com.govimitra.govimitra.model.Buyer;
import com.govimitra.govimitra.model.Farmer;
import com.govimitra.govimitra.repository.BuyerRepository;
import com.govimitra.govimitra.repository.FarmerRepository;
import com.govimitra.govimitra.service.CropService;
import com.govimitra.govimitra.service.RatingService;
import com.govimitra.govimitra.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    @Autowired private FarmerRepository farmerRepository;
    @Autowired private BuyerRepository buyerRepository;
    @Autowired private RatingService ratingService;
    @Autowired private CropService cropService;


    @GetMapping("/farmer/{id}")
    public ResponseEntity<Map<String, Object>> getFarmerProfile(@PathVariable Long id) {
        Farmer farmer = farmerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Farmer not found: " + id));

        Map<String, Object> profile = new HashMap<>();
        profile.put("farmer", FarmerDTO.fromEntity(farmer));
        profile.put("averageRating", ratingService.getAverageRating(id));
        profile.put("ratings", ratingService.getRatingsForUser(id)
                .stream().map(RatingDTO::fromEntity).collect(Collectors.toList()));
        profile.put("expiredListings", cropService.getExpiredListingsForFarmer(id)
                .stream().map(CropListingDTO::fromEntity).collect(Collectors.toList()));

        return ResponseEntity.ok(profile);
    }


    @GetMapping("/buyer/{id}")
    public ResponseEntity<Map<String, Object>> getBuyerProfile(@PathVariable Long id) {
        Buyer buyer = buyerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Buyer not found: " + id));

        Map<String, Object> profile = new HashMap<>();
        profile.put("buyer", BuyerDTO.fromEntity(buyer));
        profile.put("averageRating", ratingService.getAverageRating(id));
        profile.put("ratings", ratingService.getRatingsForUser(id)
                .stream().map(RatingDTO::fromEntity).collect(Collectors.toList()));

        return ResponseEntity.ok(profile);
    }
}
