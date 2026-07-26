package com.govimitra.govimitra.repository;

import com.govimitra.govimitra.model.AgriOfficer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AgriOfficerRepository extends JpaRepository<AgriOfficer, Long> {
    Optional<AgriOfficer> findByGnDivisionCode(String gnDivisionCode);
}
