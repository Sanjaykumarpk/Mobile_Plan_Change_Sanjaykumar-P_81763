package com.example.demo.controller;

import com.example.demo.dto.AuthResponse;
import com.example.demo.dto.LoginRequest;
import com.example.demo.dto.SignupRequest;
import com.example.demo.model.User;
import com.example.demo.service.AuthServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired private AuthServiceImpl authService;

    @PostMapping("/signup")
    public String signup(@RequestBody SignupRequest req) {
        authService.register(req);
        return "User registered. OTP sent to your email.";
    }

    @PostMapping("/verify-otp")
    public String verifyOtp(@RequestParam String email, @RequestParam String otp) {
        return authService.verifyOtp(email, otp);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest req) {
        return authService.login(req);
    }

    // Step 1: Request OTP for password reset
    @PostMapping("/forgot-password")
    public String forgotPassword(@RequestParam String email) {
        authService.initiatePasswordResetWithOtp(email);
        return "OTP sent to your email";
    }

    // Step 2: Reset password with OTP
    @PostMapping("/reset-password-with-otp")
    public String resetPasswordWithOtp(
        @RequestParam String email,
        @RequestParam String otp,
        @RequestParam String newPassword
    ) {
        authService.resetPasswordWithOtp(email, otp, newPassword);
        return "Password reset successfully";
    }

    @PutMapping("/update-profile-by-mobile")
    public User updateProfileByMobile(@RequestParam String mobile, @RequestBody User updated) {
        return authService.updateProfileByMobile(mobile, updated);
    }

    @PutMapping("/update-profile-by-email")
    public User updateProfileByEmail(@RequestParam String email, @RequestBody User updated) {
        return authService.updateProfileByEmail(email, updated);
    }
}
