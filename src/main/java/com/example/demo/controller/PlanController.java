package com.example.demo.controller;

import com.example.demo.model.*;
import com.example.demo.repo.*;
import com.example.demo.service.PlanService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class PlanController {

    @Autowired private PlanService planService;

    @GetMapping("/plans")
    public List<Plan> getPlans(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) Integer minData) {
        return planService.getPlans(category, minPrice, maxPrice, minData);
    }

    @GetMapping("/plans/{id}")
    public Plan getPlan(@PathVariable Long id) {
        return planService.getPlan(id);
    }

    @GetMapping("/addons")
    public List<Addon> getAddons() {
        return planService.getAddons();
    }

    @PostMapping("/plans")
    public Plan createPlan(@RequestBody Plan plan) {
        return planService.createPlan(plan);
    }

    @PostMapping("/customize")
    public CustomPlan customizePlan(@RequestBody CustomPlan customPlan) {
        return planService.customizePlan(customPlan);
    }


    @PostMapping("/customize/quote")
    public Map<String, Object> getCustomQuote(@RequestBody Map<String, Integer> customRequest) {
        return planService.getCustomQuote(customRequest);
    }

    @GetMapping("/recommendations")
    public List<Plan> recommendPlans(@RequestParam Long userId) {
        return planService.recommendPlans(userId);
    }

    @PostMapping("/customize/freeform")
    public CustomPlan saveFreeformCustomPlan(@RequestBody Map<String, Integer> customRequest) {
        return planService.saveFreeformCustomPlan(customRequest);
    }
    @GetMapping("/plans/filter")
    public List<Plan> filterPlans(
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) Integer minDataLimit,
            @RequestParam(required = false) Integer minValidity,
            @RequestParam(required = false) String offersKeyword) {

        return planService.filterPlans(minPrice, maxPrice, minDataLimit, minValidity, offersKeyword);
    }

}
