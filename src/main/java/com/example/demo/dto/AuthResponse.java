package com.example.demo.dto;
import lombok.*;
@Data @AllArgsConstructor
public class AuthResponse {
    private String accessToken;
    private String tokenType;
    private long expiresIn;
}