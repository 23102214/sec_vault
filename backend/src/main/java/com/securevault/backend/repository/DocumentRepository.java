package com.securevault.backend.repository;

import com.securevault.backend.entity.Document;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DocumentRepository extends JpaRepository<Document, String>, JpaSpecificationExecutor<Document> {
    List<Document> findByOrganizationIdAndIsDeletedFalse(String organizationId);
    List<Document> findByOrganizationIdAndOwnerIdAndIsDeletedFalse(String organizationId, String ownerId);
    List<Document> findByOrganizationIdAndOwnerDepartmentAndIsDeletedFalse(String organizationId, String department);
    Optional<Document> findByIdAndOrganizationId(String id, String organizationId);
    long countByOrganizationIdAndIsDeletedFalse(String organizationId);
}
