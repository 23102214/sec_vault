package com.securevault.backend.controller;

import com.securevault.backend.audit.AuditLogService;
import com.securevault.backend.dto.ApiResponse;
import com.securevault.backend.entity.AuditLog;
import com.securevault.backend.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/audit")
@RequiredArgsConstructor
public class AuditController {

    private final AuditLogService auditLogService;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<List<AuditLog>>> getLogs(@AuthenticationPrincipal UserPrincipal user) {
        List<AuditLog> logs = auditLogService.getRecentAuditLogs(user.getOrganizationId());
        return ResponseEntity.ok(ApiResponse.success(logs, "Audit trail retrieved successfully"));
    }
}
