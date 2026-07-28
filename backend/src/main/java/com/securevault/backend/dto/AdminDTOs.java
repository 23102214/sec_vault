package com.securevault.backend.dto;

import lombok.Builder;
import lombok.Data;

import java.util.Map;

public class AdminDTOs {

    @Data
    @Builder
    public static class DashboardStats {
        private long totalUsers;
        private long totalDocuments;
        private long totalStorageBytes;
        private long failedLoginsLast24h;
        private long totalSecurityAlerts;
        private Map<String, Long> documentsByCategory;
        private Map<String, Long> usersByRole;
    }
}
