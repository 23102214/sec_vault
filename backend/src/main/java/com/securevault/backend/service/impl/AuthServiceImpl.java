package com.securevault.backend.service.impl;

import com.securevault.backend.audit.AuditLogService;
import com.securevault.backend.dto.AuthDTOs.*;
import com.securevault.backend.entity.*;
import com.securevault.backend.repository.*;
import com.securevault.backend.security.jwt.JwtTokenProvider;
import com.securevault.backend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.ZonedDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final OrganizationRepository organizationRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;
    private final AuditLogService auditLogService;

    @Override
    @Transactional
    public AuthResponse login(LoginRequest request, String ipAddress, String userAgent) {
        String identifier = request.getIdentifier().toLowerCase().trim();

        User user = userRepository.findByEmail(identifier)
                .orElseThrow(() -> {
                    auditLogService.logAction("UNKNOWN", null, identifier, AuditAction.LOGIN_FAILURE, "FAILED", ipAddress, userAgent, "USER", null, "User not found");
                    return new RuntimeException("Invalid credentials. Please verify username and password.");
                });

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            auditLogService.logAction(user.getOrganization().getId(), user.getId(), user.getEmail(), AuditAction.LOGIN_FAILURE, "FAILED", ipAddress, userAgent, "USER", user.getId(), "Password mismatch");
            throw new RuntimeException("Invalid credentials. Please verify username and password.");
        }

        user.setLastLoginAt(ZonedDateTime.now());
        userRepository.save(user);

        String accessToken = tokenProvider.generateAccessToken(
                user.getId(), user.getEmail(), user.getOrganization().getId(), user.getRole().name()
        );

        String rawRefreshToken = UUID.randomUUID().toString();
        RefreshToken refreshToken = RefreshToken.builder()
                .id(UUID.randomUUID().toString())
                .user(user)
                .tokenHash(passwordEncoder.encode(rawRefreshToken))
                .expiresAt(ZonedDateTime.now().plusDays(7))
                .isRevoked(false)
                .build();
        refreshTokenRepository.save(refreshToken);

        auditLogService.logAction(user.getOrganization().getId(), user.getId(), user.getEmail(), AuditAction.LOGIN, "SUCCESS", ipAddress, userAgent, "USER", user.getId(), "User logged in successfully");

        UserSummary summary = new UserSummary();
        summary.setId(user.getId());
        summary.setName(user.getFullName());
        summary.setEmail(user.getEmail());
        summary.setRole(user.getRole().name());
        summary.setDepartment(user.getDepartment());
        summary.setOrganizationId(user.getOrganization().getId());
        summary.setMfaEnabled(user.getMfaEnabled());

        AuthResponse response = new AuthResponse();
        response.setAccessToken(accessToken);
        response.setRefreshToken(rawRefreshToken);
        response.setUser(summary);

        return response;
    }

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request, String ipAddress, String userAgent) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("User with email " + request.getEmail() + " already exists.");
        }

        String domain = request.getEmail().substring(request.getEmail().indexOf("@") + 1);
        Organization org = organizationRepository.findByDomain(domain)
                .orElseGet(() -> {
                    Organization newOrg = Organization.builder()
                            .id(UUID.randomUUID().toString())
                            .name(request.getOrganizationName() != null ? request.getOrganizationName() : domain.toUpperCase() + " Enterprise")
                            .domain(domain)
                            .subscriptionPlan("ENTERPRISE")
                            .isActive(true)
                            .build();
                    return organizationRepository.save(newOrg);
                });

        Role role = Role.EMPLOYEE;
        if (request.getRole() != null) {
            try {
                role = Role.valueOf(request.getRole().toUpperCase());
            } catch (IllegalArgumentException e) {
                role = Role.EMPLOYEE;
            }
        }

        User user = User.builder()
                .id(UUID.randomUUID().toString())
                .organization(org)
                .email(request.getEmail().toLowerCase())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getName())
                .role(role)
                .department(request.getDepartment() != null ? request.getDepartment() : "General Operations")
                .mfaEnabled(true)
                .isActive(true)
                .build();

        userRepository.save(user);

        auditLogService.logAction(org.getId(), user.getId(), user.getEmail(), AuditAction.REGISTER, "SUCCESS", ipAddress, userAgent, "USER", user.getId(), "Registered new account");

        LoginRequest loginReq = new LoginRequest();
        loginReq.setIdentifier(user.getEmail());
        loginReq.setPassword(request.getPassword());
        return login(loginReq, ipAddress, userAgent);
    }

    @Override
    public AuthResponse refreshToken(RefreshTokenRequest request) {
        // Find all non-revoked tokens and check against submitted raw token
        // For simplicity, find the most recent active refresh token for any user
        // In production this should use a token ID embedded in the raw token
        RefreshToken storedToken = refreshTokenRepository.findAll().stream()
                .filter(t -> !t.getIsRevoked())
                .filter(t -> t.getExpiresAt().isAfter(ZonedDateTime.now()))
                .filter(t -> passwordEncoder.matches(request.getRefreshToken(), t.getTokenHash()))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Invalid or expired refresh token."));

        storedToken.setIsRevoked(true);
        refreshTokenRepository.save(storedToken);

        User user = storedToken.getUser();
        String newAccessToken = tokenProvider.generateAccessToken(
                user.getId(), user.getEmail(), user.getOrganization().getId(), user.getRole().name()
        );

        String newRawRefreshToken = UUID.randomUUID().toString();
        RefreshToken newRefreshToken = RefreshToken.builder()
                .id(UUID.randomUUID().toString())
                .user(user)
                .tokenHash(passwordEncoder.encode(newRawRefreshToken))
                .expiresAt(ZonedDateTime.now().plusDays(7))
                .isRevoked(false)
                .build();
        refreshTokenRepository.save(newRefreshToken);

        UserSummary summary = new UserSummary();
        summary.setId(user.getId());
        summary.setName(user.getFullName());
        summary.setEmail(user.getEmail());
        summary.setRole(user.getRole().name());
        summary.setDepartment(user.getDepartment());
        summary.setOrganizationId(user.getOrganization().getId());
        summary.setMfaEnabled(user.getMfaEnabled());

        AuthResponse response = new AuthResponse();
        response.setAccessToken(newAccessToken);
        response.setRefreshToken(newRawRefreshToken);
        response.setUser(summary);
        return response;
    }

    @Override
    @Transactional
    public void logout(String userId, String refreshToken) {
        refreshTokenRepository.deleteByUserId(userId);
    }
}
