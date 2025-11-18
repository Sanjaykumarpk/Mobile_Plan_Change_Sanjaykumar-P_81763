//package com.example.demo.service;
//
//import com.example.demo.dto.UsageDto;
//import com.example.demo.model.Order;
//import com.example.demo.model.Usage;
//import com.example.demo.repo.OrderRepository;
//import com.example.demo.repo.UsageRepository;
//
//import org.springframework.stereotype.Service;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.data.domain.PageRequest;
//import org.springframework.data.domain.Pageable;
//
//
//import java.time.LocalDateTime;
//import java.util.List;
//
//@Service
//public class UsageService {
//    @Autowired
//    private OrderRepository orderRepository;
//
//    @Autowired
//    private UsageRepository usageRepository;
//
//
//public UsageDto getCurrentUsageForUser(Long userId) {
//    Pageable topOne = PageRequest.of(0, 1);
//    List<Order> orders = orderRepository.findActivatedOrdersLimited(userId, topOne);
//    if (orders.isEmpty()) {
//        throw new RuntimeException("No active order found");
//    }
//    Order activeOrder = orders.get(0);
//
//    Usage usage = usageRepository.findByOrderId(activeOrder.getId())
//            .orElseThrow(() -> new RuntimeException("No usage data found"));
//
//    LocalDateTime now = LocalDateTime.now();
//    String status;
//    LocalDateTime expiry = activeOrder.getActivatedAt().plusDays(28);
//    if (expiry.isBefore(now)) {
//        status = "EXPIRED";
//    } else if (expiry.minusDays(3).isBefore(now)) {
//        status = "EXPIRING_SOON";
//    } else {
//        status = "ACTIVE";
//    }
//    UsageDto dto = new UsageDto();
//    dto.setPlanName(activeOrder.getPlanName());
//    dto.setDataLeftMb(usage.getDataLeftMb());
//    dto.setCallsLeftMin(usage.getCallsLeftMin());
//    dto.setSmsLeft(usage.getSmsLeft());
//    dto.setExpiresOn(expiry);
//    dto.setStatus(status);
//    return dto;
//}
//}
//
//
package com.example.demo.service;

import com.example.demo.dto.UsageDto;
import com.example.demo.model.Order;
import com.example.demo.model.Usage;
import com.example.demo.repo.OrderRepository;
import com.example.demo.repo.UsageRepository;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class UsageService {
    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UsageRepository usageRepository;

    public UsageDto getCurrentUsageForUser(Long userId) {

        Pageable topOne = PageRequest.of(0, 1);
        List<Order> orders = orderRepository.findActivatedOrdersLimited(userId, topOne);

        if (orders.isEmpty()) {
            throw new RuntimeException("No active order found");
        }

        Order activeOrder = orders.get(0);

        Usage usage = usageRepository.findByOrderId(activeOrder.getId())
                .orElseThrow(() -> new RuntimeException("No usage data found"));

        LocalDateTime now = LocalDateTime.now();
        String status;
        LocalDateTime expiry = activeOrder.getActivatedAt().plusDays(28);
        if (expiry.isBefore(now)) {
            status = "EXPIRED";
        } else if (expiry.minusDays(3).isBefore(now)) {
            status = "EXPIRING_SOON";
        } else {
            status = "ACTIVE";
        }
        UsageDto dto = new UsageDto();
        dto.setPlanName(activeOrder.getPlanName());
        dto.setDataLeftMb(usage.getDataLeftMb());
        dto.setCallsLeftMin(usage.getCallsLeftMin());
        dto.setSmsLeft(usage.getSmsLeft());
        dto.setExpiresOn(expiry);
        dto.setStatus(status);
        return dto;
    }
}

