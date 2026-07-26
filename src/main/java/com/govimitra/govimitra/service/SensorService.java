package com.govimitra.govimitra.service;

import com.govimitra.govimitra.model.AreaSensorReading;
import com.govimitra.govimitra.repository.AreaSensorReadingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class SensorService {

    @Autowired private AreaSensorReadingRepository sensorRepository;

    
    public AreaSensorReading recordReading(String gnDivisionCode, double humidity,
                                           double soilMoisture, double temperature,
                                           double waterLevel, String notes,
                                           Long officerId) {
        AreaSensorReading reading = new AreaSensorReading();
        reading.setGnDivisionCode(gnDivisionCode);
        reading.setHumidity(humidity);
        reading.setSoilMoisture(soilMoisture);
        reading.setTemperature(temperature);
        reading.setWaterLevel(waterLevel);
        reading.setNotes(notes);
        reading.setRecordedByOfficerId(officerId);
        reading.setRecordedAt(LocalDateTime.now());
        return sensorRepository.save(reading);
    }

    
    
    public List<AreaSensorReading> getLatestReadingsPerDivision() {
        List<String> divisionCodes = sensorRepository.findAllDistinctGnDivisionCodes();
        List<AreaSensorReading> latest = new ArrayList<>();
        for (String code : divisionCodes) {
            sensorRepository.findTopByGnDivisionCodeOrderByRecordedAtDesc(code)
                    .ifPresent(latest::add);
        }
        return latest;
    }

    
    public List<AreaSensorReading> getReadingsForDivision(String gnDivisionCode) {
        return sensorRepository.findByGnDivisionCodeOrderByRecordedAtDesc(gnDivisionCode);
    }
}
