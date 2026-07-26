package com.govimitra.govimitra.service;

import com.govimitra.govimitra.exception.DuplicateResourceException;
import com.govimitra.govimitra.exception.InvalidStateTransitionException;
import com.govimitra.govimitra.exception.ResourceNotFoundException;
import com.govimitra.govimitra.model.*;
import com.govimitra.govimitra.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RatingService {

    @Autowired private RatingRepository ratingRepository;
    @Autowired private ForwardContractRepository contractRepository;

    
    
    
    public Rating submitRating(Long contractId, Long reviewerUserId, int score, String comment) {
        ForwardContract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new ResourceNotFoundException("Contract not found: " + contractId));

        
        if (contract.getContractStatus() != ContractStatus.DELIVERED) {
            throw new InvalidStateTransitionException(
                    "Ratings can only be submitted after the contract has been marked as DELIVERED.");
        }

        
        Long revieweeUserId;
        if (reviewerUserId.equals(contract.getFarmer().getId())) {
            revieweeUserId = contract.getBuyer().getId();
        } else if (reviewerUserId.equals(contract.getBuyer().getId())) {
            revieweeUserId = contract.getFarmer().getId();
        } else {
            throw new IllegalArgumentException("Reviewer is not a party to this contract.");
        }

        
        ratingRepository.findByContractIdAndReviewerUserId(contractId, reviewerUserId)
                .ifPresent(existing -> {
                    throw new DuplicateResourceException(
                            "You have already submitted a rating for this contract.");
                });

        if (score < 1 || score > 5) {
            throw new IllegalArgumentException("Score must be between 1 and 5.");
        }

        Rating rating = new Rating();
        rating.setContract(contract);
        rating.setReviewerUserId(reviewerUserId);
        rating.setRevieweeUserId(revieweeUserId);
        rating.setScore(score);
        rating.setComment(comment);
        rating.setCreatedAt(LocalDateTime.now());

        return ratingRepository.save(rating);
    }

    
    public List<Rating> getRatingsForUser(Long userId) {
        return ratingRepository.findByRevieweeUserId(userId);
    }

    
    public Double getAverageRating(Long userId) {
        return ratingRepository.findAverageScoreByRevieweeUserId(userId);
    }
}
