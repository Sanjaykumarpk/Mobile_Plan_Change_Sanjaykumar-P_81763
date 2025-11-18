package com.example.demo.service;

import com.example.demo.model.*;
import com.example.demo.repo.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class PlanService {

    @Autowired private PlanRepository planRepo;
    @Autowired private AddonRepository addonRepo;
    @Autowired private CustomPlanRepository customPlanRepo;

    public List<Plan> getPlans(String category, Double minPrice, Double maxPrice, Integer minData) {
        List<Plan> plans = planRepo.findAll();
        if (category != null) plans.removeIf(p -> !p.getCategory().equalsIgnoreCase(category));
        if (minPrice != null) plans.removeIf(p -> p.getPrice() < minPrice);
        if (maxPrice != null) plans.removeIf(p -> p.getPrice() > maxPrice);
        if (minData != null) plans.removeIf(p -> p.getDataLimitMb() < minData);
        return plans;
    }

    public Plan getPlan(Long id) {
        return planRepo.findById(id).orElseThrow(() -> new RuntimeException("Plan not found"));
    }

    public List<Addon> getAddons() {
        return addonRepo.findAll();
    }

    public Plan createPlan(Plan plan) {
        return planRepo.save(plan);
    }

    public CustomPlan customizePlan(CustomPlan customPlan) {
        BigDecimal total = BigDecimal.ZERO;

        if (customPlan.getBasePlan() != null) {
            total = total.add(BigDecimal.valueOf(customPlan.getBasePlan().getPrice()));
        }

        if (customPlan.getSelectedAddons() != null) {
            for (Addon addon : customPlan.getSelectedAddons()) {
                total = total.add(BigDecimal.valueOf(addon.getPrice()));
            }
        }

        total = total.setScale(2, RoundingMode.HALF_UP);
        customPlan.setTotalPrice(total.doubleValue());
        customPlan.setCustomizedDescription("Customized plan priced based on base and addons");

        // 💡 Only save if frontend asked to
        if (customPlan.isSave()) {
            return customPlanRepo.save(customPlan);
        } else {
            return customPlan; // Just return the object, not saved
        }
    }

    public Map<String, Object> getCustomQuote(Map<String, Integer> customRequest) {
        int dataLimitMb = customRequest.getOrDefault("dataLimitMb", 0);
        int voiceMinutes = customRequest.getOrDefault("voiceMinutes", 0);
        int smsCount = customRequest.getOrDefault("smsCount", 0);
        int validityDays = customRequest.getOrDefault("validityDays", 30);

        double dailyPrice = (dataLimitMb * 0.07) + (voiceMinutes * 0.025) + (smsCount * 0.009);
        double price = dailyPrice * (validityDays / 30.0);

        Map<String, Object> response = new HashMap<>();
        response.put("price", price);
        return response;
    }

    public List<Plan> recommendPlans(Long userId) {
        return planRepo.findAll().stream()
                .filter(p -> p.getPrice() < 500)
                .collect(Collectors.toList());
    }

    public CustomPlan saveFreeformCustomPlan(Map<String, Integer> customRequest) {
        int dataLimitMb = customRequest.getOrDefault("dataLimitMb", 0);
        int voiceMinutes = customRequest.getOrDefault("voiceMinutes", 0);
        int smsCount = customRequest.getOrDefault("smsCount", 0);
        int validityDays = customRequest.getOrDefault("validityDays", 30);
        double dailyPrice = (dataLimitMb * 0.07) + (voiceMinutes * 0.025) + (smsCount * 0.009);
        double price = dailyPrice * (validityDays / 30.0);

        CustomPlan customPlan = new CustomPlan();
        customPlan.setDataLimitMb(dataLimitMb);
        customPlan.setVoiceMinutes(voiceMinutes);
        customPlan.setSmsCount(smsCount);
        customPlan.setValidityDays(validityDays);
        customPlan.setTotalPrice(price);
        customPlan.setCustomizedDescription("User designed plan with validity " + validityDays + " days");
        return customPlanRepo.save(customPlan);
    }
    public List<Plan> filterPlans(Double minPrice, Double maxPrice, Integer minDataLimit, Integer minValidity, String offersKeyword) {
        List<Plan> allPlans = getPlans(null, null, null, null);
        return allPlans.stream()
            .filter(p -> (minPrice == null || p.getPrice() >= minPrice))  // use p.getPrice() directly
            .filter(p -> (maxPrice == null || p.getPrice() <= maxPrice))
            .filter(p -> (minDataLimit == null || p.getDataLimitMb() >= minDataLimit))
            .filter(p -> (minValidity == null || p.getValidityDays() >= minValidity))
            .filter(p -> (offersKeyword == null || 
                          (p.getOffers() != null && p.getOffers().toLowerCase().contains(offersKeyword.toLowerCase()))))
            .collect(Collectors.toList());
    }

}
