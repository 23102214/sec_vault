package com.securevault.backend.controller;

import com.securevault.backend.dto.ApiResponse;
import com.securevault.backend.dto.DocumentDTOs.DocumentResponse;
import com.securevault.backend.security.UserPrincipal;
import com.securevault.backend.service.DocumentService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/v1/documents")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;

    @PostMapping("/upload")
    public ResponseEntity<ApiResponse<DocumentResponse>> upload(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "title", required = false) String title,
            @RequestParam(value = "category", required = false) String category,
            @RequestParam(value = "classification", required = false) String classification,
            @AuthenticationPrincipal UserPrincipal user,
            HttpServletRequest request) throws Exception {

        DocumentResponse response = documentService.uploadDocument(
                file, title, category, classification,
                user.getOrganizationId(), user.getId(), user.getEmail(),
                request.getRemoteAddr(), request.getHeader("User-Agent")
        );

        return ResponseEntity.ok(ApiResponse.success(response, "File encrypted with AES-256 and uploaded successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<DocumentResponse>>> getAll(@AuthenticationPrincipal UserPrincipal user) {
        List<DocumentResponse> documents = documentService.getAllDocuments(user.getOrganizationId(), user.getId(), user.getRole());
        return ResponseEntity.ok(ApiResponse.success(documents, "Documents retrieved successfully"));
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<byte[]> download(
            @PathVariable("id") String id,
            @AuthenticationPrincipal UserPrincipal user,
            HttpServletRequest request) throws Exception {

        byte[] decryptedBytes = documentService.downloadDocument(
                id, user.getOrganizationId(), user.getId(), user.getEmail(),
                request.getRemoteAddr(), request.getHeader("User-Agent")
        );

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"decrypted_doc_" + id + "\"")
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(decryptedBytes);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable("id") String id,
            @AuthenticationPrincipal UserPrincipal user,
            HttpServletRequest request) throws Exception {

        documentService.deleteDocument(
                id, user.getOrganizationId(), user.getId(), user.getEmail(),
                request.getRemoteAddr(), request.getHeader("User-Agent")
        );

        return ResponseEntity.ok(ApiResponse.success(null, "Document deleted successfully"));
    }
}
