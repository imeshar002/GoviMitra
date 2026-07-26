package com.govimitra.govimitra.controller;

import com.govimitra.govimitra.dto.SensorReadingDTO;
import com.govimitra.govimitra.service.SensorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/sensor")
public class SensorController {

    @Autowired private SensorService sensorService;


    @GetMapping("/all")
    public ResponseEntity<List<SensorReadingDTO>> getAllLatest() {
        List<SensorReadingDTO> dtos = sensorService.getLatestReadingsPerDivision()
                .stream().map(SensorReadingDTO::fromEntity).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/division/{gnCode}")
    public ResponseEntity<List<SensorReadingDTO>> getByDivision(@PathVariable String gnCode) {
        List<SensorReadingDTO> dtos = sensorService.getReadingsForDivision(gnCode)
                .stream().map(SensorReadingDTO::fromEntity).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PostMapping("/reading")
    @PreAuthorize("hasRole('AGRI_OFFICER')")
    public ResponseEntity<SensorReadingDTO> recordReading(@RequestBody Map<String, Object> body) {
        String gnCode = (String) body.get("gnDivisionCode");
        double humidity = Double.parseDouble(body.get("humidity").toString());
        double soil = Double.parseDouble(body.get("soilMoisture").toString());
        double temp = Double.parseDouble(body.get("temperature").toString());
        double water = Double.parseDouble(body.get("waterLevel").toString());
        String notes = (String) body.getOrDefault("notes", "");
        Long officerId = Long.parseLong(body.get("officerId").toString());

        return ResponseEntity.ok(SensorReadingDTO.fromEntity(
                sensorService.recordReading(gnCode, humidity, soil, temp, water, notes, officerId)
        ));
    }
}
