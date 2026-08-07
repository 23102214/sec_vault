package com.securevault.backend.service;

import com.securevault.backend.dto.DocumentDTOs.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface DocumentService {
    DocumentResponse uploadDocument(MultipartFile file, String title, String category, String classification, String orgId, String userId, String userEmail, String ip, String userAgent) throws Exception;
    byte[] downloadDocument(String documentId, String orgId, String userId, String userEmail, String ip, String userAgent) throws Exception;
    List<DocumentResponse> getAllDocuments(String orgId, String userId, String role);
    void deleteDocument(String documentId, String orgId, String userId, String userEmail, String ip, String userAgent) throws Exception;
}
