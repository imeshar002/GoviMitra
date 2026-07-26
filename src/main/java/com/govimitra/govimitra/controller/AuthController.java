package com.govimitra.govimitra.controller;

import com.govimitra.govimitra.config.JwtUtil;
import com.govimitra.govimitra.dto.*;
import com.govimitra.govimitra.model.Buyer;
import com.govimitra.govimitra.model.Farmer;
import com.govimitra.govimitra.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired private AuthService authService;
    @Autowired private JwtUtil jwtUtil;

    @PostMapping("/register-farmer")
    public ResponseEntity<FarmerDTO> registerFarmer(@Valid @RequestBody RegisterFarmerRequestDTO request) {
        Farmer saved = authService.registerFarmer(request);
        return ResponseEntity.ok(FarmerDTO.fromEntity(saved));
    }

    @PostMapping("/register-buyer")
    public ResponseEntity<BuyerDTO> registerBuyer(@Valid @RequestBody RegisterBuyerRequestDTO request) {
        Buyer saved = authService.registerBuyer(request);
        return ResponseEntity.ok(BuyerDTO.fromEntity(saved));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@Valid @RequestBody LoginRequestDTO request) {
        LoginResponseDTO response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @PreAuthorize("hasRole('AGRI_OFFICER')")
    @GetMapping("/unverified-buyers")
    public ResponseEntity<java.util.List<BuyerDTO>> getUnverifiedBuyers() {
        java.util.List<BuyerDTO> dtos = authService.getUnverifiedBuyers()
                .stream().map(BuyerDTO::fromEntity).collect(java.util.stream.Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PreAuthorize("hasRole('AGRI_OFFICER')")
    @PutMapping("/verify-buyer/{buyerId}")
    public ResponseEntity<BuyerDTO> verifyBuyer(@PathVariable Long buyerId,
                                                 Authentication auth) {
        Buyer verified = authService.verifyBuyer(buyerId, null);
        return ResponseEntity.ok(BuyerDTO.fromEntity(verified));
    }
}