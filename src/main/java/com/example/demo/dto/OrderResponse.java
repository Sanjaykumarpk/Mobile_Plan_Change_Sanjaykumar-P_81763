package com.example.demo.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderResponse {
    private Long orderId;
    private Long userId;
    private Double totalAmount;
    private String status;
    private String paymentStatus;
    private String paymentTransactionId;
    private LocalDateTime createdAt;
    private LocalDateTime paidAt;
    private LocalDateTime activatedAt;
    private String message;
}