package com.govimitra.govimitra.repository;

import com.govimitra.govimitra.model.ContractStatus;
import com.govimitra.govimitra.model.ForwardContract;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ForwardContractRepository extends JpaRepository<ForwardContract,Long> {
    List<ForwardContract>findByFarmerId(Long farmerId);
    List<ForwardContract>findByBuyerId(Long buyerId);
    List<ForwardContract>findByContractStatus(ContractStatus status);
    Optional<ForwardContract> findByCropListingId(Long cropListingId);
}