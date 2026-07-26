package com.govimitra.govimitra.service;

import com.govimitra.govimitra.model.Notification;
import com.govimitra.govimitra.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;



@Service
public class NotificationService {

    @Autowired private NotificationRepository notificationRepository;

    
    public Notification createNotification(Long recipientUserId, String message, String type) {
        Notification notification = new Notification();
        notification.setRecipientUserId(recipientUserId);
        notification.setMessage(message);
        notification.setType(type);
        notification.setRead(false);
        notification.setCreatedAt(LocalDateTime.now());
        return notificationRepository.save(notification);
    }

    
    public List<Notification> getNotificationsForUser(Long userId) {
        return notificationRepository.findByRecipientUserIdOrderByCreatedAtDesc(userId);
    }

    
    public long countUnread(Long userId) {
        return notificationRepository.countByRecipientUserIdAndIsReadFalse(userId);
    }

    
    public void markRead(Long notificationId) {
        notificationRepository.findById(notificationId).ifPresent(n -> {
            n.setRead(true);
            notificationRepository.save(n);
        });
    }

    
    public void markAllRead(Long userId) {
        List<Notification> unread = notificationRepository
                .findByRecipientUserIdOrderByCreatedAtDesc(userId);
        unread.stream()
              .filter(n -> !n.isRead())
              .forEach(n -> {
                  n.setRead(true);
                  notificationRepository.save(n);
              });
    }
}
