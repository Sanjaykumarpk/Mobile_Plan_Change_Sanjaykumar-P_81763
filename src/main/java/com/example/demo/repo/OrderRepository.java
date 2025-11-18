package com.example.demo.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import com.example.demo.model.Order;

import org.springframework.data.domain.Pageable; 
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Order> findByStatus(Order.OrderStatus status);
    List<Order> findByPaymentStatus(Order.PaymentStatus paymentStatus);
    
    @Query("SELECT o FROM Order o WHERE o.userId = :userId AND o.status = 'ACTIVATED' ORDER BY o.activatedAt DESC")
    List<Order> findActivatedOrdersByUserId(@Param("userId") Long userId);
//    @Query("SELECT o FROM Order o WHERE o.userId = :userId AND o.status = 'ACTIVATED' ORDER BY o.activatedAt DESC")
//    Order findTopByUserIdAndStatusActivatedOrderByActivatedAtDesc(@Param("userId") Long userId);
    @Query("SELECT o FROM Order o WHERE o.userId = :userId AND o.status = 'ACTIVATED' ORDER BY o.activatedAt DESC")
    List<Order> findActivatedOrdersLimited(@Param("userId") Long userId, Pageable pageable);

    
}