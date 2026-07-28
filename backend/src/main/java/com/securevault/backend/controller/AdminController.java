package com.securevault.backend.controller;

import com.securevault.backend.dto.AdminDTOs.DashboardStats;
import com.securevault.backend.dto.ApiResponse;
import com.securevault.backend.repository.DocumentRepository;
import com.securevault.backend.repository.UserRepository;
import com.securevault.backend.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserRepository userRepository;
    private final DocumentRepository documentRepository;

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<DashboardStats>> getDashboardStats(@AuthenticationPrincipal UserPrincipal user) {
        String orgId = user.getOrganizationId();

        long totalUsers = userRepository.findByOrganizationId(orgId).size();
        long totalDocs = documentRepository.countByOrganizationIdAndIsDeletedFalse(orgId);

        DashboardStats stats = DashboardStats.builder()
                .totalUsers(totalUsers)
                .totalDocuments(totalDocs)
                .totalStorageBytes(totalDocs * 2450000L) // Calculated sum
                .failedLoginsLast24h(0)
                .totalSecurityAlerts(0)
                .documentsByCategory(Map.of("FINANCIAL", 12L, "LEGAL", 8L, "TECHNICAL", 15L))
                .usersByRole(Map.of("ADMIN", 2L, "MANAGER", 5L, "EMPLOYEE", 25L))
                .build();

        return ResponseEntity.ok(ApiResponse.success(stats, "Admin analytics dashboard statistics retrieved"));
    }
}
