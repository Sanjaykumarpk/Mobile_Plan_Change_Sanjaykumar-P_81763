package com.example.demo.dto;

import com.example.demo.model.CartItem;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartResponse {
    private boolean success;
    private String message;
    private CartItem data;
    
    // Constructor for success
    public CartResponse(boolean success, CartItem data) {
        this.success = success;
        this.data = data;
        this.message = "Item added to cart successfully";
    }
    
    // Constructor for error
    public CartResponse(boolean success, String message) {
        this.success = success;
        this.message = message;
        this.data = null;
    }
}
