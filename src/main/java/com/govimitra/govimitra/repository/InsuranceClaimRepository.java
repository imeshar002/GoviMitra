package com.govimitra.govimitra.repository;

import com.govimitra.govimitra.model.InsuranceClaim;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface InsuranceClaimRepository extends JpaRepository<InsuranceClaim, Long> {
    
    Optional<InsuranceClaim> findByContractId(Long contractId);
}