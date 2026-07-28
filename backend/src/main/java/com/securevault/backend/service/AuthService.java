package com.securevault.backend.service;

import com.securevault.backend.dto.AuthDTOs.*;

public interface AuthService {
    AuthResponse login(LoginRequest request, String ipAddress, String userAgent);
    AuthResponse register(RegisterRequest request, String ipAddress, String userAgent);
    AuthResponse refreshToken(RefreshTokenRequest request);
    void logout(String userId, String refreshToken);
}
