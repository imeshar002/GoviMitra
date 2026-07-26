package com.govimitra.govimitra.controller;

import com.govimitra.govimitra.dto.RatingDTO;
import com.govimitra.govimitra.service.RatingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/ratings")
public class RatingController {

    @Autowired private RatingService ratingService;


    @PostMapping("/submit")
    public ResponseEntity<RatingDTO> submit(@RequestBody Map<String, Object> body) {
        Long contractId = Long.parseLong(body.get("contractId").toString());
        Long reviewerUserId = Long.parseLong(body.get("reviewerUserId").toString());
        int score = Integer.parseInt(body.get("score").toString());
        String comment = (String) body.getOrDefault("comment", "");

        return ResponseEntity.ok(RatingDTO.fromEntity(
                ratingService.submitRating(contractId, reviewerUserId, score, comment)
        ));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<RatingDTO>> getRatings(@PathVariable Long userId) {
        List<RatingDTO> dtos = ratingService.getRatingsForUser(userId)
                .stream().map(RatingDTO::fromEntity).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/average/{userId}")
    public ResponseEntity<Map<String, Object>> getAverage(@PathVariable Long userId) {
        Double avg = ratingService.getAverageRating(userId);
        return ResponseEntity.ok(Map.of("average", avg != null ? avg : 0.0));
    }
}
