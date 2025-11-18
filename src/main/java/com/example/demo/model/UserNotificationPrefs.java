package com.example.demo.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserNotificationPrefs {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name="user_id")
    private User user;

    private boolean emailAlerts = true;
    private boolean smsAlerts = true;
    private boolean inappAlerts = true;
    private boolean promoAlerts = true;
}			