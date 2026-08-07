package com.securevault.backend.service.impl;

import com.securevault.backend.audit.AuditLogService;
import com.securevault.backend.dto.DocumentDTOs.*;
import com.securevault.backend.encryption.Aes256EncryptionService;
import com.securevault.backend.entity.*;
import com.securevault.backend.repository.*;
import com.securevault.backend.service.DocumentService;
import com.securevault.backend.storage.SupabaseStorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.security.MessageDigest;
import java.util.HexFormat;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DocumentServiceImpl implements DocumentService {

    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;
    private final OrganizationRepository organizationRepository;
    private final Aes256EncryptionService encryptionService;
    private final SupabaseStorageService storageService;
    private final AuditLogService auditLogService;

    @Override
    @Transactional
    public DocumentResponse uploadDocument(MultipartFile file, String title, String category, String classification,
                                           String orgId, String userId, String userEmail, String ip, String userAgent) throws Exception {
        byte[] rawBytes = file.getBytes();

        // 1. Calculate SHA-256 Checksum
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        byte[] hash = digest.digest(rawBytes);
        String sha256Hex = HexFormat.of().formatHex(hash);

        // 2. Generate Random 12-byte IV & Encrypt with AES-256
        byte[] iv = encryptionService.generateIv();
        byte[] encryptedBytes = encryptionService.encrypt(rawBytes, iv);
        String encodedIv = encryptionService.encodeIv(iv);

        // 3. Store Encrypted Payload in Supabase Storage
        String storagePath = storageService.uploadEncryptedFile(orgId, encryptedBytes, file.getOriginalFilename());

        User owner = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Owner user not found"));
        Organization org = organizationRepository.findById(orgId)
                .orElseThrow(() -> new RuntimeException("Organization not found"));

        Classification classEnum = Classification.CONFIDENTIAL;
        if (classification != null) {
            try {
                classEnum = Classification.valueOf(classification.toUpperCase());
            } catch (Exception e) {
                classEnum = Classification.CONFIDENTIAL;
            }
        }

        Document document = Document.builder()
                .id(UUID.randomUUID().toString())
                .organization(org)
                .owner(owner)
                .title(title != null ? title : file.getOriginalFilename())
                .fileName(file.getOriginalFilename())
                .mimeType(file.getContentType() != null ? file.getContentType() : "application/octet-stream")
                .encryptedFilePath(storagePath)
                .fileSizeBytes((long) rawBytes.length)
                .encryptionAlgo("AES-256-GCM")
                .encryptionIv(encodedIv)
                .checksumSha256(sha256Hex)
                .category(category != null ? category : "General")
                .classification(classEnum)
                .version(1)
                .isArchived(false)
                .isDeleted(false)
                .build();

        documentRepository.save(document);

        auditLogService.logAction(orgId, userId, userEmail, AuditAction.UPLOAD, "SUCCESS", ip, userAgent, "DOCUMENT", document.getId(), "Uploaded document encrypted with AES-256-GCM");

        return mapToDTO(document);
    }

    @Override
    public byte[] downloadDocument(String documentId, String orgId, String userId, String userEmail, String ip, String userAgent) throws Exception {
        Document document = documentRepository.findByIdAndOrganizationId(documentId, orgId)
                .orElseThrow(() -> new RuntimeException("Document not found or unauthorized"));

        byte[] encryptedBytes = storageService.downloadEncryptedFile(document.getEncryptedFilePath());
        byte[] iv = encryptionService.decodeIv(document.getEncryptionIv());

        byte[] decryptedBytes = encryptionService.decrypt(encryptedBytes, iv);

        auditLogService.logAction(orgId, userId, userEmail, AuditAction.DOWNLOAD, "SUCCESS", ip, userAgent, "DOCUMENT", document.getId(), "Downloaded and decrypted document");

        return decryptedBytes;
    }

    @Override
    public List<DocumentResponse> getAllDocuments(String orgId, String userId, String role) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Document> docs;
        if ("ADMIN".equals(role)) {
            docs = documentRepository.findByOrganizationIdAndIsDeletedFalse(orgId);
        } else if ("MANAGER".equals(role)) {
            if (user.getDepartment() != null && !user.getDepartment().trim().isEmpty()) {
                docs = documentRepository.findByOrganizationIdAndOwnerDepartmentAndIsDeletedFalse(orgId, user.getDepartment());
            } else {
                docs = documentRepository.findByOrganizationIdAndOwnerIdAndIsDeletedFalse(orgId, userId);
            }
        } else {
            docs = documentRepository.findByOrganizationIdAndOwnerIdAndIsDeletedFalse(orgId, userId);
        }
        return docs.stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void deleteDocument(String documentId, String orgId, String userId, String userEmail, String ip, String userAgent) throws Exception {
        Document document = documentRepository.findByIdAndOrganizationId(documentId, orgId)
                .orElseThrow(() -> new RuntimeException("Document not found"));

        document.setIsDeleted(true);
        documentRepository.save(document);

        storageService.deleteEncryptedFile(document.getEncryptedFilePath());

        auditLogService.logAction(orgId, userId, userEmail, AuditAction.DELETE, "SUCCESS", ip, userAgent, "DOCUMENT", document.getId(), "Soft deleted document");
    }

    private DocumentResponse mapToDTO(Document doc) {
        return DocumentResponse.builder()
                .id(doc.getId())
                .title(doc.getTitle())
                .fileName(doc.getFileName())
                .mimeType(doc.getMimeType())
                .fileSizeBytes(doc.getFileSizeBytes())
                .encryptionAlgo(doc.getEncryptionAlgo())
                .category(doc.getCategory())
                .classification(doc.getClassification().name())
                .tags(doc.getTags())
                .version(doc.getVersion())
                .isArchived(doc.getIsArchived())
                .ownerName(doc.getOwner().getFullName())
                .ownerEmail(doc.getOwner().getEmail())
                .createdAt(doc.getCreatedAt())
                .updatedAt(doc.getUpdatedAt())
                .build();
    }
}
