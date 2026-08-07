package com.securevault.backend.storage;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.UUID;

@Service
public class SupabaseStorageService {

    @Value("${securevault.supabase.url}")
    private String supabaseUrl;

    @Value("${securevault.supabase.service-role-key}")
    private String serviceRoleKey;

    @Value("${securevault.supabase.storage-bucket}")
    private String storageBucket;

    private final HttpClient httpClient = HttpClient.newHttpClient();

    public String uploadEncryptedFile(String orgId, byte[] encryptedData, String originalFileName) throws Exception {
        String path = orgId + "/" + UUID.randomUUID() + "-" + originalFileName + ".enc";
        String uploadUrl = supabaseUrl + "/storage/v1/object/" + storageBucket + "/" + path;

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(uploadUrl))
                .header("Authorization", "Bearer " + serviceRoleKey)
                .header("apikey", serviceRoleKey)
                .header("Content-Type", "application/octet-stream")
                .header("x-upsert", "true")
                .POST(HttpRequest.BodyPublishers.ofByteArray(encryptedData))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());

        if (response.statusCode() >= 200 && response.statusCode() < 300) {
            return path;
        } else {
            throw new RuntimeException("Supabase upload failed: " + response.statusCode() + " - " + response.body());
        }
    }

    public byte[] downloadEncryptedFile(String filePath) throws Exception {
        String downloadUrl = supabaseUrl + "/storage/v1/object/" + storageBucket + "/" + filePath;

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(downloadUrl))
                .header("Authorization", "Bearer " + serviceRoleKey)
                .header("apikey", serviceRoleKey)
                .GET()
                .build();

        HttpResponse<byte[]> response = httpClient.send(request, HttpResponse.BodyHandlers.ofByteArray());

        if (response.statusCode() == 200) {
            return response.body();
        } else {
            throw new RuntimeException("Supabase download failed: " + response.statusCode());
        }
    }

    public boolean deleteEncryptedFile(String filePath) throws Exception {
        String deleteUrl = supabaseUrl + "/storage/v1/object/" + storageBucket + "/" + filePath;
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(deleteUrl))
                .header("Authorization", "Bearer " + serviceRoleKey)
                .header("apikey", serviceRoleKey)
                .DELETE()
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() >= 200 && response.statusCode() < 300) {
            return true;
        }

        throw new RuntimeException("Supabase delete failed: " + response.statusCode() + " - " + response.body());
    }
}
