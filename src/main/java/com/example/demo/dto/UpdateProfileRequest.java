	package com.example.demo.dto;
import lombok.*;

@Data public class UpdateProfileRequest {
    private String fullName;
    private String address;
    private String mobile;
}