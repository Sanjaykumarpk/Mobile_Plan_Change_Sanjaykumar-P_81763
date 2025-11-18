package com.example.demo.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentRequest {
    private String cardNumber;
    private String expiryDate;
    private String cvv;
    private String cardHolderName;
    private String transactionId;
}