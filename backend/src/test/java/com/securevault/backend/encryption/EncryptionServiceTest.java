package com.securevault.backend.encryption;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.*;

class EncryptionServiceTest {

    private Aes256EncryptionService encryptionService;

    @BeforeEach
    void setUp() {
        encryptionService = new Aes256EncryptionService();
        ReflectionTestUtils.setField(encryptionService, "masterKeyHex", "4f8a12b9c3e7d5a0123456789abcdef0123456789abcdef0123456789abcdef0");
    }

    @Test
    @DisplayName("Verify AES-256 GCM encryption and decryption roundtrip preserves original plaintext")
    void testEncryptionDecryptionRoundtrip() throws Exception {
        String originalText = "CONFIDENTIAL_BANKING_FINANCIAL_REPORT_2026";
        byte[] iv = encryptionService.generateIv();

        byte[] encryptedBytes = encryptionService.encrypt(originalText.getBytes(), iv);
        assertNotNull(encryptedBytes);
        assertNotEquals(originalText, new String(encryptedBytes));

        byte[] decryptedBytes = encryptionService.decrypt(encryptedBytes, iv);
        String decryptedText = new String(decryptedBytes);

        assertEquals(originalText, decryptedText);
    }

    @Test
    @DisplayName("Verify unique IV generation creates non-null 12-byte initialization vectors")
    void testIvGeneration() {
        byte[] iv1 = encryptionService.generateIv();
        byte[] iv2 = encryptionService.generateIv();

        assertEquals(12, iv1.length);
        assertEquals(12, iv2.length);
        assertNotEquals(encryptionService.encodeIv(iv1), encryptionService.encodeIv(iv2));
    }
}
