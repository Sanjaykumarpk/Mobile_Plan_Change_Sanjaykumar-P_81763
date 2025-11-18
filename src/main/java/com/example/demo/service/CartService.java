//package com.example.demo.service;
//
//import java.util.List;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//
//import com.example.demo.model.Addon;
//import com.example.demo.model.CartItem;
//import com.example.demo.model.CustomPlan;
//import com.example.demo.model.Plan;
//import com.example.demo.repo.AddonRepository;
//import com.example.demo.repo.CartItemRepository;
//import com.example.demo.repo.PlanRepository;
//import com.example.demo.repo.CustomPlanRepository;
//
//@Service
//public class CartService {
//
//    @Autowired
//    private CartItemRepository cartItemRepository;
//    @Autowired
//    private PlanRepository planRepository; // not static
//    @Autowired
//    private AddonRepository addonRepository; 
//    	
//    	@Autowired
//    	private CustomPlanRepository customPlanRepository;  // NOT CustomPlanRepository
//
//
////    public CartItem addToCart(Long userId, Long planId,Long addonId, int quantity) {
////        CartItem item = new CartItem();
////        item.setUserId(userId);
////        item.setPlanId(planId);
////        item.setQuantity(quantity);
////        Plan plan = PlanRepository.findById(planId).orElse(null);
////        if (plan != null) {
////            item.setPlanName(plan.getName());
////            item.setPrice(plan.getPrice());
////        }
////        if (addonId != null) {
////            item.setAddonId(addonId);
////            Addon addon = addonRepository.findById(addonId).orElse(null);
////            if (addon != null) {
////                item.setPlanName(addon.getName());  // Store addon name as planName
////                item.setPrice(addon.getPrice());
////            }
////        }
////        return cartItemRepository.save(item);
////    }
//    public CartItem addToCart(Long userId, Long planId, Long addonId, Long customizePlanId, int quantity) {
//        CartItem item = new CartItem();
//        item.setUserId(userId);
//        item.setQuantity(quantity);
//
//        // Only fetch plan if planId is not null
//        if (planId != null) {
//            item.setPlanId(planId);
//            Plan plan = planRepository.findById(planId).orElse(null);
//            if (plan != null) {
//                item.setPlanName(plan.getName());
//                item.setPrice(plan.getPrice());
//            }
//        }
//        
//        // Only fetch addon if addonId is not null
//        if (addonId != null) {
//            item.setAddonId(addonId);
//            Addon addon = addonRepository.findById(addonId).orElse(null);
//            if (addon != null) {
//                item.setPlanName(addon.getName());  // Store addon name as planName
//                item.setPrice(addon.getPrice());
//            }
//        }
////        if (customizePlanId != null) {
////            item.setCustomizePlanId(customizePlanId);
////            CustomPlan customizePlan = customPlanRepository.findById(customizePlanId).orElse(null);
////            
////            System.out.println("DEBUG: customizePlan = " + customizePlan);
////            if (customizePlan != null) {
////                System.out.println("DEBUG: basePlan = " + customizePlan.getBasePlan());
////                System.out.println("DEBUG: totalPrice = " + customizePlan.getTotalPrice());
////                
////                String name = customizePlan.getBasePlan() != null 
////                    ? customizePlan.getBasePlan().getName() + " (Customized)" 
////                    : "Custom Plan";
////                
////                System.out.println("DEBUG: Final name = " + name);
////                item.setPlanName(name);
////                item.setPrice(customizePlan.getTotalPrice());
////            }
////        }
////        else if (customizePlanId != null) {
////            item.setCustomizePlanId(customizePlanId);
////            CustomPlan customizePlan = customPlanRepository.findById(customizePlanId).orElse(null);
////            
////            if (customizePlan != null) {
////                String name;
////                
////                // FREEFORM: No base plan
////                if (customizePlan.getBasePlan() == null) {
////                    name = "Freeform: " + customizePlan.getDataLimitMb() + "MB, " + 
////                           customizePlan.getVoiceMinutes() + " mins, " + 
////                           customizePlan.getSmsCount() + " SMS";
////                } 
////                // BUNDLE: Has base plan
////                else {
////                    name = customizePlan.getBasePlan().getName() + " (Customized)";
////                }
////                
////                item.setPlanName(name);
////                item.setPrice(customizePlan.getTotalPrice());
////            }
////        }
//        else if (customizePlanId != null) {
//            item.setCustomizePlanId(customizePlanId);
//            CustomPlan customizePlan = customPlanRepository.findById(customizePlanId).orElse(null);
//            
//            System.out.println("DEBUG: customizePlanId = " + customizePlanId);
//            System.out.println("DEBUG: customizePlan = " + customizePlan);
//            
//            if (customizePlan != null) {
//                System.out.println("DEBUG: basePlan = " + customizePlan.getBasePlan());
//                System.out.println("DEBUG: totalPrice = " + customizePlan.getTotalPrice());
//                System.out.println("DEBUG: dataLimitMb = " + customizePlan.getDataLimitMb());
//                
//                String name;
//                
//                // FREEFORM: No base plan
//                if (customizePlan.getBasePlan() == null) {
//                    name = "Freeform: " + customizePlan.getDataLimitMb() + "MB, " + 
//                           customizePlan.getVoiceMinutes() + " mins, " + 
//                           customizePlan.getSmsCount() + " SMS";
//                } 
//                // BUNDLE: Has base plan
//                else {
//                    name = customizePlan.getBasePlan().getName() + " (Customized)";
//                }
//                
//                System.out.println("DEBUG: Final name = " + name);
//                System.out.println("DEBUG: Final price = " + customizePlan.getTotalPrice());
//                
//                item.setPlanName(name);
//                item.setPrice(customizePlan.getTotalPrice());
//            } else {
//                System.out.println("DEBUG: customizePlan is NULL!");
//            }
//        }
//
//
//        return cartItemRepository.save(item);
//    }
//    public void removeFromCart(Long id) {
//        if (cartItemRepository.existsById(id)) {
//            cartItemRepository.deleteById(id);
//        } else {
//            throw new RuntimeException("Cart item not found with id " + id);
//        }
//    }
//
//    
//
//
//    public List<CartItem> getCartItemsByUser(Long userId) {
//        return cartItemRepository.findByUserId(userId);
//    }
//}
package com.example.demo.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.CartResponse;
import com.example.demo.model.Addon;
import com.example.demo.model.CartItem;
import com.example.demo.model.CustomPlan;
import com.example.demo.model.Plan;
import com.example.demo.repo.AddonRepository;
import com.example.demo.repo.CartItemRepository;
import com.example.demo.repo.PlanRepository;
import com.example.demo.repo.CustomPlanRepository;

@Service
public class CartService {

    @Autowired
    private CartItemRepository cartItemRepository;
    @Autowired
    private PlanRepository planRepository;
    @Autowired
    private AddonRepository addonRepository; 
    @Autowired
    private CustomPlanRepository customPlanRepository;


    // ✅ UPDATED ADD TO CART - Checks for duplicates
    public CartResponse addToCart(Long userId, Long planId, Long addonId, Long customizePlanId, int quantity) {
        
        // CASE 1: Adding a Plan
        if (planId != null) {
            Optional<CartItem> existingItem = cartItemRepository.findByUserIdAndPlanId(userId, planId);
            if (existingItem.isPresent()) {
                return new CartResponse(false, "This plan is already in your cart!");
            } else {
                CartItem item = new CartItem();
                item.setUserId(userId);
                item.setPlanId(planId);
                item.setQuantity(quantity);
                
                Plan plan = planRepository.findById(planId).orElse(null);
                if (plan != null) {
                    item.setPlanName(plan.getName());
                    item.setPrice(plan.getPrice());
                }
                CartItem savedItem = cartItemRepository.save(item);
                return new CartResponse(true, savedItem);
            }
        }
        
        // CASE 2: Adding an Addon - same logic
        if (addonId != null) {
            Optional<CartItem> existingItem = cartItemRepository.findByUserIdAndAddonId(userId, addonId);
            if (existingItem.isPresent()) {
                return new CartResponse(false, "This addon is already in your cart!");
            } else {
                CartItem item = new CartItem();
                item.setUserId(userId);
                item.setAddonId(addonId);
                item.setQuantity(quantity);
                
                Addon addon = addonRepository.findById(addonId).orElse(null);
                if (addon != null) {
                    item.setPlanName(addon.getName());
                    item.setPrice(addon.getPrice());
                }
                CartItem savedItem = cartItemRepository.save(item);
                return new CartResponse(true, savedItem);
            }
        }
        
        // CASE 3: Adding a Custom Plan - same logic
        if (customizePlanId != null) {
            Optional<CartItem> existingItem = cartItemRepository.findByUserIdAndCustomizePlanId(userId, customizePlanId);
            if (existingItem.isPresent()) {
                return new CartResponse(false, "This custom plan is already in your cart!");
            } else {
                CartItem item = new CartItem();
                item.setUserId(userId);
                item.setCustomizePlanId(customizePlanId);
                item.setQuantity(quantity);
                
                CustomPlan customizePlan = customPlanRepository.findById(customizePlanId).orElse(null);
                if (customizePlan != null) {
                    String name;
                    if (customizePlan.getBasePlan() == null) {
                        name = "Freeform: " + customizePlan.getDataLimitMb() + "MB, " + customizePlan.getVoiceMinutes() + " mins, " + customizePlan.getSmsCount() + " SMS";
                    } else {
                        name = customizePlan.getBasePlan().getName() + " (Customized)";
                    }
                    item.setPlanName(name);
                    item.setPrice(customizePlan.getTotalPrice());
                }
                CartItem savedItem = cartItemRepository.save(item);
                return new CartResponse(true, savedItem);
            }
        }
        
        return new CartResponse(false, "No valid plan, addon, or custom plan ID provided");
    }

    public void removeFromCart(Long id) {
        if (cartItemRepository.existsById(id)) {
            cartItemRepository.deleteById(id);
        } else {
            throw new RuntimeException("Cart item not found with id " + id);
        }
    }

    public List<CartItem> getCartItemsByUser(Long userId) {
        return cartItemRepository.findByUserId(userId);
    }
    
    // ✅ Optional: Clear entire cart
    public void clearCartByUserId(Long userId) {
        List<CartItem> items = cartItemRepository.findByUserId(userId);
        cartItemRepository.deleteAll(items);
    }
    
    // ✅ Optional: Update quantity
    public CartItem updateQuantity(Long cartItemId, int newQuantity) {
        Optional<CartItem> item = cartItemRepository.findById(cartItemId);
        if (item.isPresent()) {
            CartItem cartItem = item.get();
            cartItem.setQuantity(newQuantity);
            return cartItemRepository.save(cartItem);
        }
        throw new RuntimeException("Cart item not found with id " + cartItemId);
    }
}
//package com.example.demo.service;
//
//import java.util.List;
//import java.util.Optional;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//
//import com.example.demo.dto.CartResponse;
//import com.example.demo.model.Addon;
//import com.example.demo.model.CartItem;
//import com.example.demo.model.CustomPlan;
//import com.example.demo.model.Plan;
//import com.example.demo.repo.AddonRepository;
//import com.example.demo.repo.CartItemRepository;
//import com.example.demo.repo.PlanRepository;
//import com.example.demo.repo.CustomPlanRepository;
//
//@Service
//public class CartService {
//
//    @Autowired
//    private CartItemRepository cartItemRepository;
//    @Autowired
//    private PlanRepository planRepository;
//    @Autowired
//    private AddonRepository addonRepository; 
//    @Autowired
//    private CustomPlanRepository customPlanRepository;
//
//
//    // ✅ UPDATED ADD TO CART - Returns CartResponse with success/error message
//    public CartResponse addToCart(Long userId, Long planId, Long addonId, Long customizePlanId, int quantity) {
//        
//        // CASE 1: Adding a Plan
//        if (planId != null) {
//            // ✅ Check if plan already exists in cart
//            Optional<CartItem> existingItem = cartItemRepository.findByUserIdAndPlanId(userId, planId);
//            
//            if (existingItem.isPresent()) {
//                // ✅ If exists → Return error message
//                return new CartResponse(false, "This plan is already in your cart!");
//            } else {
//                // ✅ If doesn't exist → Create new entry
//                CartItem item = new CartItem();
//                item.setUserId(userId);
//                item.setPlanId(planId);
//                item.setQuantity(quantity);
//                
//                Plan plan = planRepository.findById(planId).orElse(null);
//                if (plan != null) {
//                    item.setPlanName(plan.getName());
//                    item.setPrice(plan.getPrice());
//                }
//                CartItem savedItem = cartItemRepository.save(item);
//                return new CartResponse(true, savedItem);
//            }
//        }
//        
//        // CASE 2: Adding an Addon
//        if (addonId != null) {
//            // ✅ Check if addon already exists in cart
//            Optional<CartItem> existingItem = cartItemRepository.findByUserIdAndAddonId(userId, addonId);
//            
//            if (existingItem.isPresent()) {
//                // ✅ If exists → Return error message
//                return new CartResponse(false, "This addon is already in your cart!");
//            } else {
//                // ✅ If doesn't exist → Create new entry
//                CartItem item = new CartItem();
//                item.setUserId(userId);
//                item.setAddonId(addonId);
//                item.setQuantity(quantity);
//                
//                Addon addon = addonRepository.findById(addonId).orElse(null);
//                if (addon != null) {
//                    item.setPlanName(addon.getName());
//                    item.setPrice(addon.getPrice());
//                }
//                CartItem savedItem = cartItemRepository.save(item);
//                return new CartResponse(true, savedItem);
//            }
//        }
//        
//        // CASE 3: Adding a Custom Plan
//        if (customizePlanId != null) {
//            // ✅ Check if custom plan already exists in cart
//            Optional<CartItem> existingItem = cartItemRepository.findByUserIdAndCustomizePlanId(userId, customizePlanId);
//            
//            if (existingItem.isPresent()) {
//                // ✅ If exists → Return error message
//                return new CartResponse(false, "This custom plan is already in your cart!");
//            } else {
//                // ✅ If doesn't exist → Create new entry
//                CartItem item = new CartItem();
//                item.setUserId(userId);
//                item.setCustomizePlanId(customizePlanId);
//                item.setQuantity(quantity);
//                
//                CustomPlan customizePlan = customPlanRepository.findById(customizePlanId).orElse(null);
//                
//                if (customizePlan != null) {
//                    String name;
//                    
//                    // FREEFORM: No base plan
//                    if (customizePlan.getBasePlan() == null) {
//                        name = "Freeform: " + customizePlan.getDataLimitMb() + "MB, " + 
//                               customizePlan.getVoiceMinutes() + " mins, " + 
//                               customizePlan.getSmsCount() + " SMS";
//                    } 
//                    // BUNDLE: Has base plan
//                    else {
//                        name = customizePlan.getBasePlan().getName() + " (Customized)";
//                    }
//                    
//                    item.setPlanName(name);
//                    item.setPrice(customizePlan.getTotalPrice());
//                }
//                CartItem savedItem = cartItemRepository.save(item);
//                return new CartResponse(true, savedItem);
//            }
//        }
//        
//        return new CartResponse(false, "No valid plan, addon, or custom plan ID provided");
//    }
//
//
//    public void removeFromCart(Long id) {
//        if (cartItemRepository.existsById(id)) {
//            cartItemRepository.deleteById(id);
//        } else {
//            throw new RuntimeException("Cart item not found with id " + id);
//        }
//    }
//
//    public List<CartItem> getCartItemsByUser(Long userId) {
//        return cartItemRepository.findByUserId(userId);
//    }
//    
//    // ✅ Clear entire cart by user
//    public void clearCartByUserId(Long userId) {
//        List<CartItem> items = cartItemRepository.findByUserId(userId);
//        cartItemRepository.deleteAll(items);
//    }
//    
//    // ✅ Update quantity
//    public CartItem updateQuantity(Long cartItemId, int newQuantity) {
//        Optional<CartItem> item = cartItemRepository.findById(cartItemId);
//        if (item.isPresent()) {
//            CartItem cartItem = item.get();
//            cartItem.setQuantity(newQuantity);
//            return cartItemRepository.save(cartItem);
//        }
//        throw new RuntimeException("Cart item not found with id " + cartItemId);
//    }
//}
//
