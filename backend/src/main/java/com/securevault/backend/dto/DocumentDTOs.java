package com.securevault.backend.dto;

import lombok.Builder;
import lombok.Data;
import java.time.ZonedDateTime;
import java.util.List;

public class DocumentDTOs {

    @Data
    @Builder
    public static class DocumentResponse {
        private String id;
        private String title;
        private String fileName;
        private String mimeType;
        private Long fileSizeBytes;
        private String encryptionAlgo;
        private String category;
        private String classification;
        private List<String> tags;
        private Integer version;
        private Boolean isArchived;
        private String ownerName;
        private String ownerEmail;
        private ZonedDateTime createdAt;
        private ZonedDateTime updatedAt;
    }

    @Data
    public static class DocumentUploadMetaData {
        private String title;
        private String category;
        private String classification;
        private List<String> tags;
    }
}
