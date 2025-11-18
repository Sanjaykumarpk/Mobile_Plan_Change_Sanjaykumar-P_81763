package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.CustomPlan;
import com.example.demo.repo.CustomPlanRepository;

@Service
public class CustomPlanService {

    @Autowired
    private CustomPlanRepository customPlanRepository;

    // This is ONLY used by CartService to fetch CustomPlan data
    public CustomPlan getCustomPlanById(Long id) {
        return customPlanRepository.findById(id).orElse(null);
    }
}
