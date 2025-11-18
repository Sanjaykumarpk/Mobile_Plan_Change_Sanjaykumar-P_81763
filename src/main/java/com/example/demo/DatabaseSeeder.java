package com.example.demo;

import com.example.demo.model.Addon;
import com.example.demo.model.Plan;
import com.example.demo.repo.AddonRepository;
import com.example.demo.repo.PlanRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DatabaseSeeder {

    @Bean
    public CommandLineRunner seedDatabase(PlanRepository planRepo, AddonRepository addonRepo) {
        return args -> {
            if (planRepo.count() == 0) {
                Plan plan1 = new Plan();
                plan1.setName("Starter Data Pack");
                plan1.setCategory("data");
                plan1.setPrice(199);
                plan1.setDataLimitMb(3000);
                plan1.setVoiceMinutes(200);
                plan1.setSmsCount(50);
                plan1.setRoamingIncluded(false);
                plan1.setValidityDays(28);
                plan1.setDescription("Great for basic usage and messaging with 3GB data include");
                plan1.setOffers("Intro offer: 10% off first month");
                planRepo.save(plan1);

                Plan plan2 = new Plan();
                plan2.setName("Talk Unlimited");
                plan2.setCategory("voice");
                plan2.setPrice(399);
                plan2.setDataLimitMb(1000);
                plan2.setVoiceMinutes(9999);
                plan2.setSmsCount(500);
                plan2.setRoamingIncluded(true);
                plan2.setValidityDays(28);
                plan2.setDescription("Unlimited national voice calls, 1GB data, 500 SMS, and full roaming.");
                plan2.setOffers("Free caller tunes");
                planRepo.save(plan2);

                Plan plan3 = new Plan();
                plan3.setName("Value Combo Pack");
                plan3.setCategory("combo");
                plan3.setPrice(549);
                plan3.setDataLimitMb(6000);
                plan3.setVoiceMinutes(1200);
                plan3.setSmsCount(1000);
                plan3.setRoamingIncluded(true);
                plan3.setValidityDays(56);
                plan3.setDescription("Balanced pack with 6GB data, 1200 mins, 1000 SMS, full roaming.");
                plan3.setOffers("Cashback on recharge, Valid for 2 months");
                planRepo.save(plan3);

                Plan plan4 = new Plan();
                plan4.setName("Ultra Data Yearly");
                plan4.setCategory("data");
                plan4.setPrice(1999);
                plan4.setDataLimitMb(24000);
                plan4.setVoiceMinutes(6000);
                plan4.setSmsCount(3000);
                plan4.setRoamingIncluded(true);
                plan4.setValidityDays(365);
                plan4.setDescription("Heavy user pack: 24GB yearly, 6000 mins calls, roaming included.");
                plan4.setOffers("Complimentary OTT streaming for 1 year");
                planRepo.save(plan4);

                Plan plan5 = new Plan();
                plan5.setName("SMS Fiesta");
                plan5.setCategory("sms");
                plan5.setPrice(129);
                plan5.setDataLimitMb(100);
                plan5.setVoiceMinutes(60);
                plan5.setSmsCount(1500);
                plan5.setRoamingIncluded(false);
                plan5.setValidityDays(30);
                plan5.setDescription("Special for frequent texters: 1500 SMS, basic data/voice.");
                plan5.setOffers("1 month free group messaging");
                planRepo.save(plan5);
            }

            if (addonRepo.count() == 0) {
                Addon addon1 = new Addon();
                addon1.setName("Extra 1GB Data");
                addon1.setType("data");
                addon1.setPrice(49);
                addon1.setValue(1024);
                addon1.setValidityDays(7);
                addonRepo.save(addon1);

                Addon addon2 = new Addon();
                addon2.setName("Extra 500 Voice Minutes");
                addon2.setType("voice");
                addon2.setPrice(79);
                addon2.setValue(500);
                addon2.setValidityDays(14);
                addonRepo.save(addon2);

                Addon addon3 = new Addon();
                addon3.setName("Unlimited Night Data");
                addon3.setType("data");
                addon3.setPrice(59);
                addon3.setValue(5000); // MB
                addon3.setValidityDays(7);
                addonRepo.save(addon3);
            }
        };
    }
}
