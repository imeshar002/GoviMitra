package com.govimitra.govimitra.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "area_sensor_readings")
public class AreaSensorReading {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String gnDivisionCode;
    private double humidity;
    private double soilMoisture;
    private double temperature;
    private double waterLevel;
    private String notes;
    private LocalDateTime recordedAt;

    private Long recordedByOfficerId;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getGnDivisionCode() { return gnDivisionCode; }
    public void setGnDivisionCode(String gnDivisionCode) { this.gnDivisionCode = gnDivisionCode; }

    public double getHumidity() { return humidity; }
    public void setHumidity(double humidity) { this.humidity = humidity; }

    public double getSoilMoisture() { return soilMoisture; }
    public void setSoilMoisture(double soilMoisture) { this.soilMoisture = soilMoisture; }

    public double getTemperature() { return temperature; }
    public void setTemperature(double temperature) { this.temperature = temperature; }

    public double getWaterLevel() { return waterLevel; }
    public void setWaterLevel(double waterLevel) { this.waterLevel = waterLevel; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public LocalDateTime getRecordedAt() { return recordedAt; }
    public void setRecordedAt(LocalDateTime recordedAt) { this.recordedAt = recordedAt; }

    public Long getRecordedByOfficerId() { return recordedByOfficerId; }
    public void setRecordedByOfficerId(Long recordedByOfficerId) { this.recordedByOfficerId = recordedByOfficerId; }
}
