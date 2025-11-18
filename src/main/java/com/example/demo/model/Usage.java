package com.example.demo.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "user_usage")
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Usage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long orderId; // ID of the active order/plan

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false)
    private int dataLeftMb;      // Data left in MB

    @Column(nullable = false)
    private int callsLeftMin;    // Voice min left

    @Column(nullable = false)
    private int smsLeft;         // SMS left

    @Column(nullable = false)
    private LocalDateTime lastUpdated;

    // Optionally you can add fields like original allocation for stats/analytics
    private int originalDataMb;
    private int originalCallsMin;
    private int originalSms;

    // For auditing or expiry calculations
    private LocalDateTime activatedAt; // activation date (optional)
}
