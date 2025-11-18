package com.example.demo.repo;

import com.example.demo.model.Usage;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UsageRepository extends JpaRepository<Usage, Long> {
    Optional<Usage> findByOrderId(Long orderId);
}
