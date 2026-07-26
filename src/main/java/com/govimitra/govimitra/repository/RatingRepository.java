package com.govimitra.govimitra.repository;

import com.govimitra.govimitra.model.Rating;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface RatingRepository extends JpaRepository<Rating, Long> {
    
    List<Rating> findByRevieweeUserId(Long revieweeUserId);

    Optional<Rating> findByContractIdAndReviewerUserId(Long contractId, Long reviewerUserId);

    @Query("SELECT AVG(r.score) FROM Rating r WHERE r.revieweeUserId = :userId")
    Double findAverageScoreByRevieweeUserId(@Param("userId") Long userId);
}
