package com.govimitra.govimitra.controller;

import com.govimitra.govimitra.dto.*;
import com.govimitra.govimitra.model.ForwardContract;
import com.govimitra.govimitra.service.ContractService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/contracts")
public class ContractController {

    @Autowired private ContractService contractService;

    @GetMapping("/farmer/{farmerId}")
    @PreAuthorize("hasRole('FARMER')")
    public ResponseEntity<List<ForwardContractDTO>> getForFarmer(@PathVariable Long farmerId) {
        return ResponseEntity.ok(
                contractService.getContractsForFarmer(farmerId)
                        .stream().map(ForwardContractDTO::fromEntity).collect(Collectors.toList())
        );
    }
    @GetMapping("/buyer/{buyerId}")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<List<ForwardContractDTO>> getForBuyer(@PathVariable Long buyerId) {
        return ResponseEntity.ok(
                contractService.getContractsForBuyer(buyerId)
                        .stream().map(ForwardContractDTO::fromEntity).collect(Collectors.toList())
        );
    }
    @PostMapping("/create")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<ForwardContractDTO> create(@Valid @RequestBody CreateContractRequestDTO request) {
        return ResponseEntity.ok(ForwardContractDTO.fromEntity(contractService.createContract(request)));
    }

    @PutMapping("/sign/{id}")
    @PreAuthorize("hasRole('FARMER')")
    public ResponseEntity<ForwardContractDTO> sign(@PathVariable Long id) {
        return ResponseEntity.ok(ForwardContractDTO.fromEntity(contractService.signContract(id)));
    }

    @PutMapping("/confirm-delivery/{id}")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<ForwardContractDTO> confirmDelivery(@PathVariable Long id) {
        return ResponseEntity.ok(ForwardContractDTO.fromEntity(contractService.confirmDelivery(id)));
    }

    @PutMapping("/force-majeure/{id}")
    public ResponseEntity<ForwardContractDTO> forceMajeure(@PathVariable Long id) {
        return ResponseEntity.ok(ForwardContractDTO.fromEntity(contractService.triggerForceMajeure(id)));
    }
}