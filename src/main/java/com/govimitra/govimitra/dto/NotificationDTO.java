package com.govimitra.govimitra.dto;

import com.govimitra.govimitra.model.Notification;
import java.time.LocalDateTime;

public class NotificationDTO {

    private Long id;
    private String message;
    private String type;
    private boolean isRead;
    private LocalDateTime createdAt;

    public static NotificationDTO fromEntity(Notification notification) {
        NotificationDTO dto = new NotificationDTO();
        dto.id = notification.getId();
        dto.message = notification.getMessage();
        dto.type = notification.getType();
        dto.isRead = notification.isRead();
        dto.createdAt = notification.getCreatedAt();
        return dto;
    }

    public Long getId() { return id; }
    public String getMessage() { return message; }
    public String getType() { return type; }
    public boolean isRead() { return isRead; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
