package com.example.demo.dto;

import lombok.*;
import java.time.LocalDate;

@Data
public class SignupRequest {
    private String email;
    private String mobile;
    private String password;
    private String fullName;
    private String address;
    private LocalDate dateOfBirth; // new field
    private String gender; 
}
