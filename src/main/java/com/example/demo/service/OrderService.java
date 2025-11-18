package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.demo.model.Order;
import com.example.demo.model.CartItem;
import com.example.demo.repo.OrderRepository;
import com.example.demo.repo.CartItemRepository;
import com.example.demo.dto.PaymentRequest;
import lombok.extern.slf4j.Slf4j;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@Slf4j
public class OrderService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private CartItemRepository cartItemRepository;
    
    @Autowired
    private NotificationService notificationService;
    
    public Order createOrderFromCart(Long userId) {
        log.info("Creating order for user: {}", userId);
        
        List<CartItem> cartItems = cartItemRepository.findByUserId(userId);
        
        if (cartItems.isEmpty()) {
            log.error("Cart is empty for user: {}", userId);
            throw new RuntimeException("Cart is empty. Please add items before checkout.");
        }
        
        Double totalAmount = cartItems.stream()
            .mapToDouble(item -> item.getPrice() != null ? item.getPrice() * item.getQuantity() : 0)
            .sum();
        String planName = "Custom Plan";  // default
        CartItem firstItem = cartItems.get(0);
        if (firstItem.getPlanName() != null && !firstItem.getPlanName().isEmpty()) {
            planName = firstItem.getPlanName();
        }

        log.info("Total amount calculated: ₹{}", totalAmount);
        log.info("Plan Name for order: {}", planName);

        
        Order order = Order.builder()
            .userId(userId)
            .totalAmount(totalAmount)
            .planName(planName) 
            .status(Order.OrderStatus.PENDING)
            .paymentStatus(Order.PaymentStatus.UNPAID)
            .createdAt(LocalDateTime.now())
            .notes("Order created from cart by user: " + userId)
            .build();
        
        Order savedOrder = orderRepository.save(order);
        log.info("Order created with ID: {} for user: {}", savedOrder.getId(), userId);
        
        notificationService.sendEmail(
            userId, 
            "Order Created", 
            "Your order #" + savedOrder.getId() + " has been created. Total: ₹" + totalAmount
        );
        
        return savedOrder;
    }
    
    public Order processPayment(Long orderId, PaymentRequest paymentRequest) {
        log.info("Processing payment for order: {}", orderId);
        
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> {
                log.error("Order not found: {}", orderId);
                return new RuntimeException("Order not found");
            });
        
        if (!order.getStatus().equals(Order.OrderStatus.PENDING)) {
            log.error("Order {} is not in PENDING status", orderId);
            throw new RuntimeException("Order cannot be processed in current status");
        }
        
        boolean paymentSuccess = Math.random() < 0.90;
        String transactionId = "TXN_" + UUID.randomUUID().toString().substring(0, 12).toUpperCase();
        
        if (paymentSuccess) {
            log.info("✅ Payment successful for order: {}", orderId);
            
            order.setPaymentStatus(Order.PaymentStatus.PAID);
            order.setPaymentTransactionId(transactionId);
            order.setStatus(Order.OrderStatus.COMPLETED);
            order.setPaidAt(LocalDateTime.now());
            
            Order savedOrder = orderRepository.save(order);
            
            notificationService.sendEmail(
                order.getUserId(),
                "✅ Payment Successful",
                "Order #" + orderId + " payment of ₹" + order.getTotalAmount() + " has been processed."
            );
            
            notificationService.sendSMS(
                order.getUserId(),
                "Payment successful! Order #" + orderId + ". Amount: ₹" + order.getTotalAmount()
            );
            
            return savedOrder;
            
        } else {
            log.warn("❌ Payment failed for order: {}", orderId);
            
            order.setPaymentStatus(Order.PaymentStatus.FAILED);
            order.setStatus(Order.OrderStatus.FAILED);
            order.setNotes("Payment processing failed");
            
            Order savedOrder = orderRepository.save(order);
            
            notificationService.sendEmail(
                order.getUserId(),
                "❌ Payment Failed",
                "Order #" + orderId + " payment could not be processed. Please try again."
            );
            
            return savedOrder;
        }
    }
    
//    public Order activatePlan(Long orderId) {
//        log.info("Activating plan for order: {}", orderId);
//        
//        Order order = orderRepository.findById(orderId)
//            .orElseThrow(() -> new RuntimeException("Order not found"));
//        
//        if (!order.getPaymentStatus().equals(Order.PaymentStatus.PAID)) {
//            log.error("Payment not completed for order: {}", orderId);
//            throw new RuntimeException("Payment not completed. Cannot activate plan.");
//        }
//        
//        order.setStatus(Order.OrderStatus.ACTIVATED);
//        order.setActivatedAt(LocalDateTime.now());
//        
//        Order savedOrder = orderRepository.save(order);
//        
//        // Clear user's cart after successful activation
//        cartItemRepository.deleteById(order.getUserId());
//        log.info("Cart cleared for user: {}", order.getUserId());
//        
//        notificationService.sendEmail(
//            order.getUserId(),
//            "✅ Plan Activated!",
//            "Your new plan from order #" + orderId + " is now active!"
//        );
//        
//        notificationService.sendSMS(
//            order.getUserId(),
//            "Your new plan is now active. Enjoy!"
//        );
//        
//        return savedOrder;
//    }
//    
    public Order activatePlan(Long orderId) {
        log.info("Activating plan for order: {}", orderId);
        
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        
        if (!order.getPaymentStatus().equals(Order.PaymentStatus.PAID)) {
            log.error("Payment not completed for order: {}", orderId);
            throw new RuntimeException("Payment not completed. Cannot activate plan.");
        }
        
        order.setStatus(Order.OrderStatus.ACTIVATED);
        order.setActivatedAt(LocalDateTime.now());
        
        Order savedOrder = orderRepository.save(order);
        
        // Clear user's cart after successful activation
        cartItemRepository.deleteById(order.getUserId());
        log.info("Cart cleared for user: {}", order.getUserId());
        
        // THESE ARE THE LINES YOU WANT TO PASTE:
        notificationService.sendInAppNotification(
            order.getUserId(),
            "Plan Activated!",
            "Your new plan from order #" + orderId + " is now active!"
        );
        notificationService.sendEmail(
            order.getUserId(),
            "Plan Activated!",
            "Congratulations! Your plan has been activated."
        );
        
        notificationService.sendSMS(
            order.getUserId(),
            "Your new plan is now active. Enjoy!"
        );
        
        return savedOrder;
    }

    public Order getOrderById(Long orderId) {
        log.info("Fetching order: {}", orderId);
        return orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
    }
    
    public List<Order> getUserOrders(Long userId) {
        log.info("Fetching orders for user: {}", userId);
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }
    
    public List<Order> getOrdersByStatus(Order.OrderStatus status) {
        log.info("Fetching orders with status: {}", status);
        return orderRepository.findByStatus(status);
    }
    
    public Order cancelOrder(Long orderId) {
        log.info("Cancelling order: {}", orderId);
        
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        
        if (!order.getStatus().equals(Order.OrderStatus.PENDING)) {
            log.error("Cannot cancel order {} in status: {}", orderId, order.getStatus());
            throw new RuntimeException("Order cannot be cancelled in current status");
        }
        
        order.setStatus(Order.OrderStatus.CANCELLED);
        Order savedOrder = orderRepository.save(order);
        
        notificationService.sendEmail(
            order.getUserId(),
            "Order Cancelled",
            "Your order #" + orderId + " has been cancelled."
        );
        
        return savedOrder;
    }
    
    public List<Order> getUserActivatedOrders(Long userId) {
        log.info("Fetching activated orders for user: {}", userId);
        return orderRepository.findActivatedOrdersByUserId(userId);
    }
    public List<Order> getOrdersByUserId(Long userId) {
    	  log.info("Fetching orders for user: {}", userId);
    	  return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    	}

}
