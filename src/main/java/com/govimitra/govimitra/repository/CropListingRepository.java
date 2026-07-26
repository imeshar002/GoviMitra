package com.govimitra.govimitra.repository;

import com.govimitra.govimitra.model.CropListing;
import com.govimitra.govimitra.model.CropStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface CropListingRepository extends JpaRepository<CropListing, Long> {

    Optional<CropListing> findById(Long id);

    
    List<CropListing> findByCropTypeAndCropStatus(String cropType, CropStatus cropStatus);

    
    List<CropListing> findByFarmerId(Long farmerId);

    @Query("SELECT c FROM CropListing c WHERE c.cropType = 'PRE_HARVEST' " +
           "AND c.cropStatus = 'LISTED' " +
           "AND c.harvestDate BETWEEN :today AND :threeDaysLater")
    List<CropListing> findFlashSaleListings(
            @Param("today") LocalDate today,
            @Param("threeDaysLater") LocalDate threeDaysLater
    );

    @Query("SELECT c FROM CropListing c WHERE c.farmer.id = :farmerId " +
           "AND c.cropStatus = 'LISTED' AND c.harvestDate < :today")
    List<CropListing> findExpiredListingsByFarmer(
            @Param("farmerId") Long farmerId,
            @Param("today") LocalDate today
    );
}
