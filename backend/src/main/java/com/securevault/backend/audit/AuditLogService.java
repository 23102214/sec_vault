package com.securevault.backend.audit;

import com.securevault.backend.entity.AuditAction;
import com.securevault.backend.entity.AuditLog;
import com.securevault.backend.repository.AuditLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.ZonedDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    @Async
    public void logAction(String orgId, String userId, String email, AuditAction action,
                          String status, String ipAddress, String userAgent,
                          String resourceType, String resourceId, String details) {
        AuditLog log = AuditLog.builder()
                .id(UUID.randomUUID().toString())
                .organizationId(orgId)
                .userId(userId)
                .userEmail(email)
                .action(action)
                .status(status)
                .ipAddress(ipAddress != null ? ipAddress : "127.0.0.1")
                .userAgent(userAgent != null ? userAgent : "SecureVault/1.0 Agent")
                .resourceType(resourceType)
                .resourceId(resourceId)
                .details(details)
                .requestId(UUID.randomUUID().toString())
                .timestamp(ZonedDateTime.now())
                .build();

        auditLogRepository.save(log);
    }

    public List<AuditLog> getRecentAuditLogs(String orgId) {
        return auditLogRepository.findTop20ByOrganizationIdOrderByTimestampDesc(orgId);
    }
}
