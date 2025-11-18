package com.example.demo.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Entity
@Table(name = "orders")
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long userId;
    
    @Column(nullable = false)
    private Double totalAmount;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OrderStatus status = OrderStatus.PENDING;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentStatus paymentStatus = PaymentStatus.UNPAID;
    
    @OneToMany(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "order_id")
    private List<CartItem> cartItems;
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    private LocalDateTime activatedAt;
    private LocalDateTime paidAt;
    
    private String paymentTransactionId;
    
    @Column(columnDefinition = "TEXT")
    private String notes;
    @Column(nullable = true)
    private String planName;

    
    public enum OrderStatus {
        PENDING("Order Pending"), 
        COMPLETED("Payment Completed"), 
        ACTIVATED("Plan Activated"), 
        FAILED("Order Failed"), 
        CANCELLED("Order Cancelled");
        
        private final String displayName;
        OrderStatus(String displayName) {
            this.displayName = displayName;
        }
        public String getDisplayName() {
            return displayName;
        }
    }
    
    public enum PaymentStatus {
        UNPAID("Unpaid"), 
        PAID("Paid"), 
        REFUNDED("Refunded"), 
        FAILED("Failed");
        
        private final String displayName;
        PaymentStatus(String displayName) {
            this.displayName = displayName;
        }
        public String getDisplayName() {
            return displayName;
        }
    }
}
