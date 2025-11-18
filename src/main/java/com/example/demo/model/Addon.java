package com.example.demo.model;
import lombok.*;




import jakarta.persistence.*;
import java.util.Objects;
@Data

@Entity
@Table(name = "addons")
public class Addon {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String type; // "data", "voice", "sms", "roaming"
    private double price;
    private int value; // e.g. 1000 (MB) or 100 (SMS)
    private int validityDays;

    // Constructors, getters, setters omitted for brevity
}