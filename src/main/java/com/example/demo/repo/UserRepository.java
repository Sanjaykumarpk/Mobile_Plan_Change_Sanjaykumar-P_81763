package com.example.demo.repo;

import com.example.demo.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    @Query("SELECT u FROM User u WHERE REPLACE(REPLACE(u.mobile, ' ', ''), '+', '') = :mobile")
    Optional<User> findByMobile(@Param("mobile") String mobile);

}



