package com.example.demo.controller;

import com.example.demo.dto.UpdateProfileRequest;
import com.example.demo.model.*;
import com.example.demo.repo.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users/me")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class ProfileController {

    @Autowired private UserRepository userRepo;
    @Autowired private UserNotificationPrefsRepository prefsRepo;

    @GetMapping
    public User getProfile(@AuthenticationPrincipal User user) {
        return user;
    }
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
    }


    @PatchMapping
    public User updateProfile(@AuthenticationPrincipal User user,
                              @RequestBody UpdateProfileRequest req) {
        if(req.getFullName()!=null) user.setFullName(req.getFullName());
        if(req.getAddress()!=null) user.setAddress(req.getAddress());
        if(req.getMobile()!=null) user.setMobile(req.getMobile());
        return userRepo.save(user);
    }

    @GetMapping("/preferences")
    public UserNotificationPrefs getPrefs(@AuthenticationPrincipal User user) {
        return prefsRepo.findByUserId(user.getId())
                .orElseGet(() -> prefsRepo.save(new UserNotificationPrefs(null, user, true,true,true,true)));
    }

    @PatchMapping("/preferences")
    public UserNotificationPrefs updatePrefs(@AuthenticationPrincipal User user,
                                             @RequestBody UserNotificationPrefs req) {
        UserNotificationPrefs prefs = prefsRepo.findByUserId(user.getId())
                .orElse(new UserNotificationPrefs());
        prefs.setUser(user);
        prefs.setEmailAlerts(req.isEmailAlerts());
        prefs.setSmsAlerts(req.isSmsAlerts());
        prefs.setInappAlerts(req.isInappAlerts());
        prefs.setPromoAlerts(req.isPromoAlerts());
        return prefsRepo.save(prefs);
    }
}
