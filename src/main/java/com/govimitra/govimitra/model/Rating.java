package com.govimitra.govimitra.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "ratings")
public class Rating {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    
    @ManyToOne
    @JoinColumn(name = "contract_id", nullable = false)
    private ForwardContract contract;

    private Long reviewerUserId;  
    private Long revieweeUserId;  

    private int score;            
    private String comment;       
    private LocalDateTime createdAt;


    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public ForwardContract getContract() { return contract; }
    public void setContract(ForwardContract contract) { this.contract = contract; }

    public Long getReviewerUserId() { return reviewerUserId; }
    public void setReviewerUserId(Long reviewerUserId) { this.reviewerUserId = reviewerUserId; }

    public Long getRevieweeUserId() { return revieweeUserId; }
    public void setRevieweeUserId(Long revieweeUserId) { this.revieweeUserId = revieweeUserId; }

    public int getScore() { return score; }
    public void setScore(int score) { this.score = score; }

    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
