package com.example.demo.model;
 
import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.time.LocalDate;
 
@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
 
    @Column(unique = true)
    private String email;
 
    @Column(unique = true)
    private String mobile;
 
    private String passwordHash;
    private String fullName;
    private String address;
    private boolean enabled = false; // user not active until OTP verified
    private Instant createdAt = Instant.now();
 
    private String otp;            // store OTP temporarily
    private Instant otpExpiry;     // OTP validity time
    private LocalDate dateOfBirth; // new field for DOB
    private String gender; 
}
 