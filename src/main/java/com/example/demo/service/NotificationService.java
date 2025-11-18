package com.example.demo.service;

import org.springframework.stereotype.Service;
import lombok.extern.slf4j.Slf4j;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@Slf4j
public class NotificationService {
    
    // ✅ STATIC CLASS FOR NOTIFICATIONS
    public static class Notification {
        public Long userId;
        public String title;
        public String message;
        public LocalDateTime timestamp;
        public String type;
        public boolean isRead;
        
        public Notification(Long userId, String title, String message, String type) {
            this.userId = userId;
            this.title = title;
            this.message = message;
            this.type = type;
            this.timestamp = LocalDateTime.now();
            this.isRead = false;
        }
    }
    
    // In-memory storage
    private static Map<Long, List<Notification>> userNotifications = new HashMap<>();
    
    // ✅ SEND EMAIL
    public void sendEmail(Long userId, String subject, String message) {
        log.info("📧 EMAIL SENT to User {}", userId);
        log.info("   Subject: {}", subject);
        log.info("   Message: {}", message);
        storeNotification(userId, subject, message, "EMAIL");
    }
    
    // ✅ SEND SMS
    public void sendSMS(Long userId, String message) {
        log.info("📱 SMS SENT to User {}", userId);
        log.info("   Message: {}", message);
        storeNotification(userId, "SMS Alert", message, "SMS");
    }
    
    // ✅ SEND IN-APP NOTIFICATION
    public void sendInAppNotification(Long userId, String title, String message) {
        log.info("🔔 IN-APP NOTIFICATION for User {}: {}", userId, title);
        storeNotification(userId, title, message, "IN_APP");
    }
    
    // ✅ STORE NOTIFICATION INTERNALLY
    private void storeNotification(Long userId, String title, String message, String type) {
        log.info("Storing {} notification for user {}", type, userId);
        userNotifications.computeIfAbsent(userId, k -> new ArrayList<>())
            .add(new Notification(userId, title, message, type));
        log.info("✅ Notification stored. Total for user {}: {}", userId, userNotifications.get(userId).size());
    }
    
    // ✅ GET ALL USER NOTIFICATIONS
    public List<Notification> getUserNotifications(Long userId) {
        log.info("Fetching notifications for user {}", userId);
        List<Notification> notifications = userNotifications.getOrDefault(userId, new ArrayList<>());
        log.info("Found {} notifications for user {}", notifications.size(), userId);
        return notifications;
    }
    
    // ✅ GET UNREAD NOTIFICATIONS ONLY
    public List<Notification> getUnreadNotifications(Long userId) {
        List<Notification> unread = new ArrayList<>();
        for (Notification notif : getUserNotifications(userId)) {
            if (!notif.isRead) {
                unread.add(notif);
            }
        }
        return unread;
    }
    
    // ✅ MARK AS READ
    public void markAsRead(Long userId, int notificationIndex) {
        List<Notification> notifications = userNotifications.get(userId);
        if (notifications != null && notificationIndex >= 0 && notificationIndex < notifications.size()) {
            notifications.get(notificationIndex).isRead = true;
            log.info("Notification marked as read for user {}", userId);
        }
    }
    
    // ✅ CLEAR ALL NOTIFICATIONS FOR USER
    public void clearNotifications(Long userId) {
        userNotifications.remove(userId);
        log.info("All notifications cleared for user {}", userId);
    }
}
