package com.govimitra.govimitra.controller;

import com.govimitra.govimitra.dto.InsuranceClaimDTO;
import com.govimitra.govimitra.model.InsuranceClaim;
import com.govimitra.govimitra.service.InsuranceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/insurance")
public class InsuranceController {

    @Autowired
    private InsuranceService insuranceService;

    @GetMapping("/claim/{contractId}")
    public ResponseEntity<InsuranceClaimDTO> getClaim(@PathVariable Long contractId) {
        InsuranceClaim claim = insuranceService.getClaimForContract(contractId);
        return ResponseEntity.ok(InsuranceClaimDTO.fromEntity(claim));
    }
}