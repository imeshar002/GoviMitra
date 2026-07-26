package com.govimitra.govimitra.repository;

import com.govimitra.govimitra.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    
    List<Notification> findByRecipientUserIdOrderByCreatedAtDesc(Long recipientUserId);
    
    long countByRecipientUserIdAndIsReadFalse(Long recipientUserId);
}
