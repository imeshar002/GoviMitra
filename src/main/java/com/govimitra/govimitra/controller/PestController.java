package com.govimitra.govimitra.controller;

import com.govimitra.govimitra.dto.PestComplaintDTO;
import com.govimitra.govimitra.service.PestComplaintService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/pest")
public class PestController {

    @Autowired private PestComplaintService pestComplaintService;


    @PostMapping("/report")
    @PreAuthorize("hasRole('FARMER')")
    public ResponseEntity<PestComplaintDTO> report(@RequestBody Map<String, String> body) {
        Long farmerId = Long.parseLong(body.get("farmerId"));
        String gnDivisionCode = body.get("gnDivisionCode");
        String pestType = body.get("pestType");
        String description = body.get("description");

        return ResponseEntity.ok(PestComplaintDTO.fromEntity(
                pestComplaintService.filePestComplaint(farmerId, gnDivisionCode, pestType, description)
        ));
    }

    @GetMapping("/division/{gnCode}")
    @PreAuthorize("hasRole('AGRI_OFFICER')")
    public ResponseEntity<List<PestComplaintDTO>> getByDivision(@PathVariable String gnCode) {
        List<PestComplaintDTO> dtos = pestComplaintService.getComplaintsForDivision(gnCode)
                .stream().map(PestComplaintDTO::fromEntity).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PutMapping("/resolve/{id}")
    @PreAuthorize("hasRole('AGRI_OFFICER')")
    public ResponseEntity<PestComplaintDTO> resolve(@PathVariable Long id) {
        return ResponseEntity.ok(PestComplaintDTO.fromEntity(pestComplaintService.resolveComplaint(id)));
    }
}
