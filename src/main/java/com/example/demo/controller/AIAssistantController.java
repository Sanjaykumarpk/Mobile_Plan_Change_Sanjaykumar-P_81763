package com.example.demo.controller;

import com.example.demo.service.AIAssistantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:5173")
public class AIAssistantController {

    @Autowired
    private AIAssistantService aiService;

    @PostMapping("/chat")
    public ResponseEntity<Map<String, String>> chat(@RequestBody Map<String, String> req) {
        String userMsg = req.get("message");
        String answer = aiService.generateResponse(userMsg);
        return ResponseEntity.ok(Map.of("answer", answer));
    }
}
