package com.govimitra.govimitra.repository;

import com.govimitra.govimitra.model.AreaSensorReading;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface AreaSensorReadingRepository extends JpaRepository<AreaSensorReading, Long> {

    List<AreaSensorReading> findByGnDivisionCodeOrderByRecordedAtDesc(String gnDivisionCode);

    Optional<AreaSensorReading> findTopByGnDivisionCodeOrderByRecordedAtDesc(String gnDivisionCode);

    @Query("SELECT DISTINCT a.gnDivisionCode FROM AreaSensorReading a")
    List<String> findAllDistinctGnDivisionCodes();
}
