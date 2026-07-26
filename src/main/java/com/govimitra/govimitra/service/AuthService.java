package com.govimitra.govimitra.service;

import com.govimitra.govimitra.config.JwtUtil;
import com.govimitra.govimitra.dto.*;
import com.govimitra.govimitra.exception.DuplicateResourceException;
import com.govimitra.govimitra.exception.InvalidCredentialsException;
import com.govimitra.govimitra.exception.ResourceNotFoundException;
import com.govimitra.govimitra.model.*;
import com.govimitra.govimitra.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired private FarmerRepository farmerRepository;
    @Autowired private BuyerRepository buyerRepository;
    @Autowired private AgriOfficerRepository agriOfficerRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private JwtUtil jwtUtil;

    public Farmer registerFarmer(RegisterFarmerRequestDTO request) {
        userRepository.findByEmail(request.getEmail()).ifPresent(existing -> {
            throw new DuplicateResourceException("Email is already registered: " + request.getEmail());
        });

        Farmer farmer = new Farmer();
        farmer.setName(request.getName());
        farmer.setEmail(request.getEmail());
        farmer.setPassword(passwordEncoder.encode(request.getPassword()));
        farmer.setDistrict(request.getDistrict());
        farmer.setLandExtentAcre(request.getLandExtentAcre());
        farmer.setGnDivisionCode(request.getGnDivisionCode());
        farmer.setPhone(request.getPhone());
        farmer.setBio(request.getBio());
        farmer.setRole("FARMER"); 

        return farmerRepository.save(farmer);
    }

    public Buyer registerBuyer(RegisterBuyerRequestDTO request) {
        userRepository.findByEmail(request.getEmail()).ifPresent(existing -> {
            throw new DuplicateResourceException("Email is already registered: " + request.getEmail());
        });

        Buyer buyer = new Buyer();
        buyer.setName(request.getName());
        buyer.setEmail(request.getEmail());
        buyer.setPassword(passwordEncoder.encode(request.getPassword()));
        buyer.setCompanyRegNumber(request.getCompanyRegNumber());
        buyer.setOrganizationName(request.getOrganizationName());
        buyer.setPhone(request.getPhone());
        buyer.setBio(request.getBio());
        buyer.setWebsite(request.getWebsite());
        buyer.setVerified(false); 
        buyer.setRole("BUYER");

        return buyerRepository.save(buyer);
    }

    
    public AgriOfficer registerAgriOfficer(String name, String email, String rawPassword,
                                            String gnDivisionCode, String gnDivisionName,
                                            String badgeNumber) {
        AgriOfficer officer = new AgriOfficer();
        officer.setName(name);
        officer.setEmail(email);
        officer.setPassword(passwordEncoder.encode(rawPassword));
        officer.setGnDivisionCode(gnDivisionCode);
        officer.setGnDivisionName(gnDivisionName);
        officer.setOfficerBadgeNumber(badgeNumber);
        officer.setRole("AGRI_OFFICER");
        return agriOfficerRepository.save(officer);
    }

    
    public Buyer verifyBuyer(Long buyerId, Long officerId) {
        Buyer buyer = buyerRepository.findById(buyerId)
                .orElseThrow(() -> new ResourceNotFoundException("Buyer not found: " + buyerId));
        buyer.setVerified(true);
        buyer.setVerifiedByOfficerId(officerId);
        return buyerRepository.save(buyer);
    }

    public java.util.List<Buyer> getUnverifiedBuyers() {
        return buyerRepository.findAll().stream()
                .filter(b -> !b.isVerified())
                .collect(java.util.stream.Collectors.toList());
    }

    
    public LoginResponseDTO login(LoginRequestDTO request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(user.getId(), user.getEmail(), user.getRole());

        return new LoginResponseDTO(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                token,
                user instanceof Buyer buyer ? buyer.isVerified() : true
        );
    }
}