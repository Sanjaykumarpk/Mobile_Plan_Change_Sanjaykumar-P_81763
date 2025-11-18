//package com.example.demo.repo;
//
//
//
//import java.util.List;
//
//import org.springframework.data.jpa.repository.JpaRepository;
//import org.springframework.stereotype.Repository;
//
//import com.example.demo.model.CartItem;
//import com.example.demo.repo.CartItemRepository;
//
//@Repository
//public interface CartItemRepository extends JpaRepository<CartItem, Long> {
//    List<CartItem> findByUserId(Long userId);
//}
package com.example.demo.repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.model.CartItem;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    
    // Find all items by user
    List<CartItem> findByUserId(Long userId);
    
    // ✅ NEW: Find if plan already exists in cart
    Optional<CartItem> findByUserIdAndPlanId(Long userId, Long planId);
    
    // ✅ NEW: Find if addon already exists in cart
    Optional<CartItem> findByUserIdAndAddonId(Long userId, Long addonId);
    
    // ✅ NEW: Find if custom plan already exists in cart
    Optional<CartItem> findByUserIdAndCustomizePlanId(Long userId, Long customizePlanId);
}
