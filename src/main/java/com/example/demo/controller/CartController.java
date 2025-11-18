package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.CartResponse;
import com.example.demo.model.CartItem;
import com.example.demo.service.CartService;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:5173")
public class CartController {

    @Autowired
    private CartService cartService;

//    @PostMapping("/add")
//    public ResponseEntity<CartItem> addToCart(@RequestBody CartItem cartItem) {
//    	CartItem saved = cartService.addToCart(
//    		    cartItem.getUserId(),      // 1st parameter
//    		    cartItem.getPlanId(),      // 2nd parameter
//    		    cartItem.getAddonId(),     // 3rd parameter
//    		    cartItem.getQuantity()     // 4th parameter
//    		);
//
//        return ResponseEntity.ok(saved);
//    }
//    @PostMapping("/add")
//    public ResponseEntity<CartItem> addToCart(@RequestBody CartItem cartItem) {
//        CartItem saved = cartService.addToCart(
//            cartItem.getUserId(),
//            cartItem.getPlanId(),
//            cartItem.getAddonId(),
//            cartItem.getCustomizePlanId(),
//            cartItem.getQuantity()
//        );
//        return ResponseEntity.ok(saved);
//    }
    @PostMapping("/add")
    public ResponseEntity<CartResponse> addToCart(
            @RequestBody CartItem cartItem) {
        
        CartResponse response = cartService.addToCart(
            cartItem.getUserId(),
            cartItem.getPlanId(),
            cartItem.getAddonId(),
            cartItem.getCustomizePlanId(),
            cartItem.getQuantity()
        );
        
        if(response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }


    @GetMapping("/user/{userId}")
    public ResponseEntity<List<CartItem>> getCartItems(@PathVariable Long userId) {
        return ResponseEntity.ok(cartService.getCartItemsByUser(userId));
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeFromCart(@PathVariable Long id) {
        cartService.removeFromCart(id);
        return ResponseEntity.noContent().build();
    }

}