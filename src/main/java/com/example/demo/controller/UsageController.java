package com.example.demo.controller;

import com.example.demo.dto.UsageDto;
import com.example.demo.service.UsageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/usage")
@CrossOrigin(origins = "http://localhost:5173")
public class UsageController {

    @Autowired
    private UsageService usageService;

    @GetMapping("/current")
    public ResponseEntity<UsageDto> getCurrentUsage(@RequestParam Long userId) {
        return ResponseEntity.ok(usageService.getCurrentUsageForUser(userId));
    }
}
