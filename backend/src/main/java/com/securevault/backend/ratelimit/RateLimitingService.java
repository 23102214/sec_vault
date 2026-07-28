package com.securevault.backend.ratelimit;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Service
public class RateLimitingService {

    @Value("${securevault.rate-limiting.login-limit-per-minute:5}")
    private int loginLimit;

    private final Map<String, AtomicInteger> requestCounts = new ConcurrentHashMap<>();
    private final Map<String, Long> windowStartTimes = new ConcurrentHashMap<>();

    public boolean isAllowed(String key, int maxRequests) {
        long currentTime = System.currentTimeMillis();
        long windowStart = windowStartTimes.computeIfAbsent(key, k -> currentTime);

        if (currentTime - windowStart > 60000) {
            windowStartTimes.put(key, currentTime);
            requestCounts.put(key, new AtomicInteger(1));
            return true;
        }

        AtomicInteger count = requestCounts.computeIfAbsent(key, k -> new AtomicInteger(0));
        return count.incrementAndGet() <= maxRequests;
    }

    public boolean checkLoginRateLimit(String ipAddress) {
        return isAllowed("login_" + ipAddress, loginLimit);
    }
}
