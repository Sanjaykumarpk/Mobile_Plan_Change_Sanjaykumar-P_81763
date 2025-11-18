package com.example.demo.model;
import lombok.*;

import java.util.List;
import jakarta.persistence.*;

@Data
@Entity
@Table(name = "custom_plans")
public class CustomPlan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Plan basePlan;

    @ManyToMany
    @JoinTable(
        name = "custom_plan_addons",
        joinColumns = @JoinColumn(name = "custom_plan_id"),
        inverseJoinColumns = @JoinColumn(name = "addon_id")
    )
    private List<Addon> selectedAddons;

    private double totalPrice;

    @Column(length = 1024)
    private String customizedDescription;
    @Transient
    private boolean save;


    // --- ADD THESE FIELDS for slider/freeform plans ---
    private int dataLimitMb;
    private int voiceMinutes;
    private int smsCount;
    private int validityDays;
}
