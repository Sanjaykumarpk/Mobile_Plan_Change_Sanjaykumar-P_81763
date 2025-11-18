package com.example.demo.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Notification {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long userId;
    
    @Column(nullable = false)
    private String title;
    
    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;
    
    @Column(nullable = false)
    private String type; // IN_APP, EMAIL, SMS
    
    @Column(nullable = false)
    private Boolean isRead;
    
    @Column(nullable = false)
    private LocalDateTime timestamp;
    
    // Optional fields for tracking
    @Column
    private String orderId;
    
    @Column
    private String category; // ORDER, PAYMENT, PLAN, PROMO, etc.
}
