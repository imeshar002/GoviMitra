package com.govimitra.govimitra.dto;

import com.govimitra.govimitra.model.AreaSensorReading;
import java.time.LocalDateTime;

public class SensorReadingDTO {

    private Long id;
    private String gnDivisionCode;
    private double humidity;
    private double soilMoisture;
    private double temperature;
    private double waterLevel;
    private String notes;
    private LocalDateTime recordedAt;
    private Long recordedByOfficerId;

    public static SensorReadingDTO fromEntity(AreaSensorReading reading) {
        SensorReadingDTO dto = new SensorReadingDTO();
        dto.id = reading.getId();
        dto.gnDivisionCode = reading.getGnDivisionCode();
        dto.humidity = reading.getHumidity();
        dto.soilMoisture = reading.getSoilMoisture();
        dto.temperature = reading.getTemperature();
        dto.waterLevel = reading.getWaterLevel();
        dto.notes = reading.getNotes();
        dto.recordedAt = reading.getRecordedAt();
        dto.recordedByOfficerId = reading.getRecordedByOfficerId();
        return dto;
    }

    public Long getId() { return id; }
    public String getGnDivisionCode() { return gnDivisionCode; }
    public double getHumidity() { return humidity; }
    public double getSoilMoisture() { return soilMoisture; }
    public double getTemperature() { return temperature; }
    public double getWaterLevel() { return waterLevel; }
    public String getNotes() { return notes; }
    public LocalDateTime getRecordedAt() { return recordedAt; }
    public Long getRecordedByOfficerId() { return recordedByOfficerId; }
}
