package com.example.demo.service;

import org.springframework.stereotype.Service;
import lombok.extern.slf4j.Slf4j;
import com.example.demo.dto.PaymentRequest;
import com.example.demo.dto.PaymentResponse;
import com.example.demo.exception.PaymentException;
import java.util.UUID;

@Service
@Slf4j
public class PaymentService {
    
    public PaymentResponse processPayment(PaymentRequest request, Double amount) {
        log.info("Processing payment of amount: ₹{}", amount);
        
        if (!isValidCard(request)) {
            throw new PaymentException("Invalid card details provided");
        }
        
        boolean success = Math.random() < 0.90;
        String transactionId = generateTransactionId();
        
        if (success) {
            log.info("✅ Payment successful - Transaction ID: {}", transactionId);
            return PaymentResponse.builder()
                .success(true)
                .transactionId(transactionId)
                .amount(amount)
                .status("PAID")
                .message("Payment processed successfully")
                .timestamp(System.currentTimeMillis())
                .build();
        } else {
            log.warn("❌ Payment failed - Transaction ID: {}", transactionId);
            return PaymentResponse.builder()
                .success(false)
                .transactionId(transactionId)
                .amount(amount)
                .status("FAILED")
                .message("Payment declined. Please try again.")
                .timestamp(System.currentTimeMillis())
                .build();
        }
    }
    
    private boolean isValidCard(PaymentRequest request) {
        return request.getCardNumber() != null && 
               request.getCardNumber().length() >= 13 &&
               request.getCvv() != null && 
               request.getCvv().length() >= 3;
    }
    
    private String generateTransactionId() {
        return "TXN_" + UUID.randomUUID().toString().substring(0, 12).toUpperCase();
    }
    
    public PaymentResponse refundPayment(String transactionId, Double amount) {
        log.info("Processing refund for transaction: {} - Amount: ₹{}", transactionId, amount);
        
        return PaymentResponse.builder()
            .success(true)
            .transactionId(transactionId)
            .amount(amount)
            .status("REFUNDED")
            .message("Refund processed successfully")
            .timestamp(System.currentTimeMillis())
            .build();
    }
}
