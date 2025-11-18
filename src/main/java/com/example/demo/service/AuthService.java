package com.example.demo.service;

import com.example.demo.dto.*;
import com.example.demo.model.User;

public interface AuthService {
    User register(SignupRequest req);
    AuthResponse login(LoginRequest req);
    
    // Password reset with OTP
    void initiatePasswordResetWithOtp(String email);
    void resetPasswordWithOtp(String email, String otp, String newPassword);
    
    // Profile updates
    User updateProfileByMobile(String mobile, User updated);
    User updateProfileByEmail(String email, User updated);
}
