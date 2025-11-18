package com.example.demo.repo;
import com.example.demo.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;


public interface UserNotificationPrefsRepository extends JpaRepository<UserNotificationPrefs, Long> {
    Optional<UserNotificationPrefs> findByUserId(Long userId);
}