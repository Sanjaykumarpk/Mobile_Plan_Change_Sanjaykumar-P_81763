package com.example.demo.model;
import lombok.*;

import java.util.List;
import jakarta.persistence.*;

@Data
@Entity


public class CartItem {
	@Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long userId;
    private Long planId;
    private int quantity;
    private String planName; 
    private Double price;
    private Long addonId;
    private Long customizePlanId;
    
}
