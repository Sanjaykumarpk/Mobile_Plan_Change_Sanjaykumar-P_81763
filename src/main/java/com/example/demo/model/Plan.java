package com.example.demo.model;
import lombok.*;




import jakarta.persistence.*;
import java.util.Objects;
@Data

@Entity
@Table(name = "plans")
public class Plan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String category;  // example: "data", "voice", "sms", "roaming"

    private double price;
    private int dataLimitMb;
    private int voiceMinutes;
    private int smsCount;
    private boolean roamingIncluded;
    private int validityDays;

    @Column(length = 1024)
    private String description;

    @Column(length = 512)
    private String offers;

    // Constructors, getters, setters, equals and hashCode omitted for brevity
}
