package com.securevault.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

public class AuthDTOs {

    @Data
    public static class LoginRequest {
        @NotBlank(message = "Email/Username is required")
        private String identifier;

        @NotBlank(message = "Password is required")
        private String password;

        private String role;
    }

    @Data
    public static class RegisterRequest {
        @NotBlank(message = "Full Name is required")
        private String name;

        @NotBlank(message = "Email is required")
        @Email(message = "Must be a valid email address")
        private String email;

        @NotBlank(message = "Password is required")
        @Size(min = 6, message = "Password must be at least 6 characters")
        private String password;

        private String department;
        private String role;
        private String organizationName;
    }

    @Data
    public static class RefreshTokenRequest {
        @NotBlank(message = "Refresh token is required")
        private String refreshToken;
    }

    @Data
    public static class AuthResponse {
        private String accessToken;
        private String refreshToken;
        private String tokenType = "Bearer";
        private UserSummary user;
    }

    @Data
    public static class UserSummary {
        private String id;
        private String name;
        private String email;
        private String role;
        private String department;
        private String organizationId;
        private Boolean mfaEnabled;
    }
}
