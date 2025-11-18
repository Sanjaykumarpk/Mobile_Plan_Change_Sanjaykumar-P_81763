package com.example.demo.service;

import org.springframework.stereotype.Service;

@Service
public class AIAssistantService {

    public String generateResponse(String userMsg) {
        String msg = userMsg.toLowerCase();
        if (msg.contains("recommend")) {
            return "Based on your usage, consider the 1.5GB/day plan for better value.";
        } else if (msg.contains("billing")) {
            return "Your last bill was ₹219. For more details, visit your Order History.";
        } else if (msg.contains("usage")) {
            return "You have 300MB data, 50 SMS, and 10 minutes left.";
        }
        return "I'm your AI assistant. Ask me about your usage, billing, or plan recommendations!";
    }
}
