package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.demo.model.Order;
import com.example.demo.service.OrderService;
import com.example.demo.dto.PaymentRequest;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import lombok.extern.slf4j.Slf4j;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173")
@Slf4j
@Tag(name = "Orders", description = "Order Management API")
public class OrderController {
    
    @Autowired
    private OrderService orderService;
    
    // ✅ CREATE ORDER - Receive userId from frontend
    @PostMapping("/create")
    @Operation(summary = "Create Order from Cart")
    @SecurityRequirement(name = "bearer")
    public ResponseEntity<?> createOrder(@RequestParam Long userId) {
        try {
            log.info("Creating order for user: {}", userId);
            Order order = orderService.createOrderFromCart(userId);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "orderId", order.getId(),
                "totalAmount", order.getTotalAmount(),
                "status", order.getStatus().toString()
            ));
        } catch (Exception e) {
            log.error("Error creating order: {}", e.getMessage());
            return ResponseEntity.status(400).body(Map.of(
                "success", false, 
                "error", e.getMessage()
            ));
        }
    }
    
    // ✅ PROCESS PAYMENT
    @PostMapping("/{orderId}/payment")
    @Operation(summary = "Process Payment (Mocked)")
    @SecurityRequirement(name = "bearer")
    public ResponseEntity<?> processPayment(
            @PathVariable Long orderId,
            @RequestBody PaymentRequest paymentRequest) {
        try {
            log.info("Processing payment for order: {}", orderId);
            Order order = orderService.processPayment(orderId, paymentRequest);
            return ResponseEntity.ok(Map.of(
                "success", order.getPaymentStatus().equals(Order.PaymentStatus.PAID),
                "orderId", order.getId(),
                "paymentStatus", order.getPaymentStatus().toString(),
                "transactionId", order.getPaymentTransactionId() != null ? order.getPaymentTransactionId() : "N/A"
            ));
        } catch (Exception e) {
            log.error("Error processing payment: {}", e.getMessage());
            return ResponseEntity.status(400).body(Map.of(
                "success", false, 
                "error", e.getMessage()
            ));
        }
    }
    
    // ✅ ACTIVATE PLAN
    @PostMapping("/{orderId}/activate")
    @Operation(summary = "Activate Plan")
    @SecurityRequirement(name = "bearer")
    public ResponseEntity<?> activatePlan(@PathVariable Long orderId) {
        try {
            log.info("Activating plan for order: {}", orderId);
            Order order = orderService.activatePlan(orderId);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "orderId", order.getId(),
                "status", order.getStatus().toString(),
                "message", "Plan activated successfully"
            ));
        } catch (Exception e) {
            log.error("Error activating plan: {}", e.getMessage());
            return ResponseEntity.status(400).body(Map.of(
                "success", false, 
                "error", e.getMessage()
            ));
        }
    }
    
    // ✅ GET ORDER DETAILS
    @GetMapping("/{orderId}")
    @Operation(summary = "Get Order Details")
    @SecurityRequirement(name = "bearer")
    public ResponseEntity<?> getOrderDetails(@PathVariable Long orderId) {
        try {
            Order order = orderService.getOrderById(orderId);
            return ResponseEntity.ok(order);
        } catch (Exception e) {
            return ResponseEntity.status(404).body(Map.of("error", e.getMessage()));
        }
    }
    
    // ✅ GET USER ORDER HISTORY
    @GetMapping("/user/{userId}")
    @Operation(summary = "Get User Order History")
    @SecurityRequirement(name = "bearer")
    public ResponseEntity<?> getUserOrders(@PathVariable Long userId) {
        try {
            log.info("Fetching orders for user: {}", userId);
            List<Order> orders = orderService.getUserOrders(userId);
            return ResponseEntity.ok(Map.of(
                "success", true, 
                "count", orders.size(), 
                "orders", orders
            ));
        } catch (Exception e) {
            log.error("Error fetching orders: {}", e.getMessage());
            return ResponseEntity.status(400).body(Map.of("error", e.getMessage()));
        }
    }
    
    // ✅ CANCEL ORDER
    @PostMapping("/{orderId}/cancel")
    @Operation(summary = "Cancel Order")
    @SecurityRequirement(name = "bearer")
    public ResponseEntity<?> cancelOrder(@PathVariable Long orderId) {
        try {
            log.info("Cancelling order: {}", orderId);
            Order order = orderService.cancelOrder(orderId);
            return ResponseEntity.ok(Map.of(
                "success", true, 
                "message", "Order cancelled successfully",
                "orderId", orderId
            ));
        } catch (Exception e) {
            log.error("Error cancelling order: {}", e.getMessage());
            return ResponseEntity.status(400).body(Map.of(
                "success", false, 
                "error", e.getMessage()
            ));
        }
    }
    
    // ✅ GET USER ACTIVATED ORDERS
    @GetMapping("/user/{userId}/activated")
    @Operation(summary = "Get User Activated Orders")
    @SecurityRequirement(name = "bearer")
    public ResponseEntity<?> getUserActivatedOrders(@PathVariable Long userId) {
        try {
            log.info("Fetching activated orders for user: {}", userId);
            List<Order> orders = orderService.getUserActivatedOrders(userId);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "count", orders.size(),
                "orders", orders
            ));
        } catch (Exception e) {
            log.error("Error fetching activated orders: {}", e.getMessage());
            return ResponseEntity.status(400).body(Map.of("error", e.getMessage()));
        }
    }
    

}
