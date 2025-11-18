package com.example.demo.service;

import com.example.demo.dto.*;
import com.example.demo.model.*;
import com.example.demo.repo.*;
import com.example.demo.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Random;

@Service
public class AuthServiceImpl implements AuthService {
    @Autowired private UserRepository userRepo;
    @Autowired private PasswordEncoder encoder;
    @Autowired private JwtUtil jwt;
    @Autowired private EmailService emailService;
  // ← NEW: Add SMS service

    @Override
    public User register(SignupRequest req) {
        User u = new User();
        u.setEmail(req.getEmail());
        u.setMobile(req.getMobile());
        u.setPasswordHash(encoder.encode(req.getPassword()));
        u.setFullName(req.getFullName());
        u.setAddress(req.getAddress());
        u.setDateOfBirth(req.getDateOfBirth());
        u.setGender(req.getGender());

        // Generate 6-digit OTP
        String otp = String.format("%06d", new Random().nextInt(999999));
        u.setOtp(otp);
        u.setOtpExpiry(Instant.now().plusSeconds(300)); // 5 min validity
        u.setEnabled(false); // disable until verified

        User saved = userRepo.save(u);

        // Send OTP via EMAIL
        emailService.sendOtpEmail(saved.getEmail(), otp, saved.getFullName());
        
        // ← NEW: Send OTP via SMS
     
        // Also print to console for debugging
        System.out.println("Generated OTP for " + saved.getEmail() + " : " + otp);

        return saved;
    }

    @Override
    public AuthResponse login(LoginRequest req) {
        User u = userRepo.findByEmail(req.getUsername())
                .or(() -> userRepo.findByMobile(req.getUsername()))
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!u.isEnabled()) throw new RuntimeException("Account not verified.");
        if (!encoder.matches(req.getPassword(), u.getPasswordHash()))
            throw new RuntimeException("Invalid password");

        String token = jwt.generateToken(u);
        return new AuthResponse(token, "Bearer", 3600);
    }

    @Override
    public void initiatePasswordResetWithOtp(String email) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with this email"));
        
        // Generate OTP
        String otp = String.format("%06d", new Random().nextInt(999999));
        user.setOtp(otp);
        user.setOtpExpiry(Instant.now().plusSeconds(300)); // 5 minutes
        userRepo.save(user);
        
        // Send OTP via EMAIL
        emailService.sendPasswordResetOtp(email, otp, user.getFullName());
        
        // ← NEW: Send OTP via SMS
       
        // Print to console for debugging
        System.out.println("Password reset OTP for " + email + " : " + otp);
    }

    @Override
    public void resetPasswordWithOtp(String email, String otp, String newPassword) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (user.getOtp() == null || user.getOtpExpiry().isBefore(Instant.now())) {
            throw new RuntimeException("OTP expired. Please request a new one.");
        }
        
        if (!user.getOtp().equals(otp)) {
            throw new RuntimeException("Invalid OTP.");
        }
        
        // Reset password
        user.setPasswordHash(encoder.encode(newPassword));
        user.setOtp(null);
        user.setOtpExpiry(null);
        userRepo.save(user);
    }

    // OTP verification for signup
    public String verifyOtp(String email, String otp) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getOtp() == null || user.getOtpExpiry().isBefore(Instant.now()))
            throw new RuntimeException("OTP expired. Please register again.");

        if (!user.getOtp().equals(otp))
            throw new RuntimeException("Invalid OTP.");

        user.setEnabled(true);
        user.setOtp(null);
        user.setOtpExpiry(null);
        userRepo.save(user);

        return "OTP verified successfully. Account activated.";
    }

    @Override
    public User updateProfileByMobile(String mobile, User updated) {
        String normalizedMobile = mobile.replaceAll("\\s+", "").replaceAll("\\+", "");
        User user = userRepo.findByMobile(normalizedMobile)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (updated.getFullName() != null) user.setFullName(updated.getFullName());
        if (updated.getAddress() != null) user.setAddress(updated.getAddress());
        if (updated.getMobile() != null) user.setMobile(updated.getMobile());

        return userRepo.save(user);
    }

    @Override
    public User updateProfileByEmail(String email, User updated) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (updated.getFullName() != null) user.setFullName(updated.getFullName());
        if (updated.getAddress() != null) user.setAddress(updated.getAddress());
        if (updated.getMobile() != null) user.setMobile(updated.getMobile());

        return userRepo.save(user);
    }
}
