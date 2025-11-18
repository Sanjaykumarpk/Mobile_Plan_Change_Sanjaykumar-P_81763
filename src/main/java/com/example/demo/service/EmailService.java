package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendOtpEmail(String toEmail, String otp, String userName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("your-email@gmail.com"); // Same as application.properties
            message.setTo(toEmail);
            message.setSubject("Your OTP for Account Verification");
            message.setText(
                "Hello " + userName + ",\n\n" +
                "Your OTP for account verification is: " + otp + "\n\n" +
                "This OTP will expire in 5 minutes.\n\n" +
                "If you did not request this, please ignore this email.\n\n" +
                "Best regards,\n" +
                "Mobile Plan Change Team"
            );
            
            mailSender.send(message);
            System.out.println("✅ OTP email sent successfully to: " + toEmail);
        } catch (Exception e) {
            System.err.println("❌ Failed to send OTP email: " + e.getMessage());
            e.printStackTrace();
        }
    }

    public void sendPasswordResetOtp(String toEmail, String otp, String userName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("your-email@gmail.com"); // Same as application.properties
            message.setTo(toEmail);
            message.setSubject("Password Reset OTP");
            message.setText(
                "Hello " + userName + ",\n\n" +
                "Your OTP for password reset is: " + otp + "\n\n" +
                "This OTP will expire in 5 minutes.\n\n" +
                "If you did not request this, please contact support immediately.\n\n" +
                "Best regards,\n" +
                "Mobile Plan Change Team"
            );
            
            mailSender.send(message);
            System.out.println("✅ Password reset OTP sent successfully to: " + toEmail);
        } catch (Exception e) {
            System.err.println("❌ Failed to send password reset OTP: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
