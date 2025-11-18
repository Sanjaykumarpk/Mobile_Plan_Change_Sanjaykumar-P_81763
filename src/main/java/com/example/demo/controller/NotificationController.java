package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.demo.service.NotificationService;
import lombok.extern.slf4j.Slf4j;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "http://localhost:5173")
@Slf4j
public class NotificationController {
    
    @Autowired
    private NotificationService notificationService;
    
    // ✅ TEST ENDPOINT - CREATE TEST NOTIFICATIONS
    @PostMapping("/test")
    public ResponseEntity<?> testNotification() {
        log.info("🧪 TEST ENDPOINT CALLED");
        notificationService.sendInAppNotification(1L, "Test Plan Activated!", "Your new plan is now active!");
        notificationService.sendEmail(1L, "Order Confirmed", "Your order has been placed successfully.");
        notificationService.sendSMS(1L, "Your payment is confirmed!");
        log.info("✅ Test notifications created successfully");
        return ResponseEntity.ok(Map.of(
            "success", true, 
            "message", "Test notifications created",
            "userId", 1L,
            "count", 3
        ));
    }
    
    // ✅ GET ALL USER NOTIFICATIONS
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<NotificationService.Notification>> getUserNotifications(@PathVariable Long userId) {
        log.info("API: Fetching notifications for user {}", userId);
        List<NotificationService.Notification> notifications = notificationService.getUserNotifications(userId);
        log.info("Found {} notifications for user {}", notifications.size(), userId);
        return ResponseEntity.ok(notifications);
    }
    
    // ✅ GET UNREAD ONLY
    @GetMapping("/user/{userId}/unread")
    public ResponseEntity<List<NotificationService.Notification>> getUnreadNotifications(@PathVariable Long userId) {
        log.info("API: Fetching unread notifications for user {}", userId);
        List<NotificationService.Notification> unread = notificationService.getUnreadNotifications(userId);
        log.info("Found {} unread notifications for user {}", unread.size(), userId);
        return ResponseEntity.ok(unread);
    }
    
    // ✅ MARK AS READ
    @PostMapping("/user/{userId}/mark-read/{index}")
    public ResponseEntity<?> markAsRead(@PathVariable Long userId, @PathVariable int index) {
        log.info("Marking notification {} as read for user {}", index, userId);
        notificationService.markAsRead(userId, index);
        return ResponseEntity.ok(Map.of("success", true, "message", "Marked as read"));
    }
    
    // ✅ CLEAR ALL
    @DeleteMapping("/user/{userId}/clear")
    public ResponseEntity<?> clearNotifications(@PathVariable Long userId) {
        log.info("Clearing all notifications for user {}", userId);
        notificationService.clearNotifications(userId);
        return ResponseEntity.ok(Map.of("success", true, "message", "All notifications cleared"));
    }
}
