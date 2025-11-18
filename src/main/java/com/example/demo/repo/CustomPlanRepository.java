package com.example.demo.repo;

import com.example.demo.model.CustomPlan;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomPlanRepository extends JpaRepository<CustomPlan, Long> {}
