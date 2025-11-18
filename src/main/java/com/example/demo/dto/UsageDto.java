package com.example.demo.dto;

import java.time.LocalDateTime;
import lombok.*;
@Data

public class UsageDto {
    private String planName;
    private int dataLeftMb;
    private int callsLeftMin;
    private int smsLeft;
    private LocalDateTime expiresOn;
    private String status; // ACTIVE, EXPIRING_SOON, EXPIRED

    // getters and setters
}
