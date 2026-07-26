package com.govimitra.govimitra.dto;

import com.govimitra.govimitra.model.Rating;
import java.time.LocalDateTime;

public class RatingDTO {

    private Long id;
    private Long contractId;
    private Long reviewerUserId;
    private Long revieweeUserId;
    private int score;
    private String comment;
    private LocalDateTime createdAt;

    public static RatingDTO fromEntity(Rating rating) {
        RatingDTO dto = new RatingDTO();
        dto.id = rating.getId();
        dto.contractId = rating.getContract().getId();
        dto.reviewerUserId = rating.getReviewerUserId();
        dto.revieweeUserId = rating.getRevieweeUserId();
        dto.score = rating.getScore();
        dto.comment = rating.getComment();
        dto.createdAt = rating.getCreatedAt();
        return dto;
    }

    public Long getId() { return id; }
    public Long getContractId() { return contractId; }
    public Long getReviewerUserId() { return reviewerUserId; }
    public Long getRevieweeUserId() { return revieweeUserId; }
    public int getScore() { return score; }
    public String getComment() { return comment; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
