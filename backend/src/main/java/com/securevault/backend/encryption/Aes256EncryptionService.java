package com.securevault.backend.encryption;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.io.InputStream;
import java.io.OutputStream;
import java.security.SecureRandom;
import java.util.Base64;

@Service
public class Aes256EncryptionService {

    private static final String ALGORITHM = "AES/GCM/NoPadding";
    private static final int GCM_TAG_LENGTH = 128;
    private static final int IV_LENGTH_BYTES = 12;

    @Value("${securevault.encryption.master-key}")
    private String masterKeyHex;

    public byte[] generateIv() {
        byte[] iv = new byte[IV_LENGTH_BYTES];
        new SecureRandom().nextBytes(iv);
        return iv;
    }

    public String encodeIv(byte[] iv) {
        return Base64.getEncoder().encodeToString(iv);
    }

    public byte[] decodeIv(String base64Iv) {
        return Base64.getDecoder().decode(base64Iv);
    }

    private SecretKey getSecretKey() {
        byte[] keyBytes = new byte[32]; // 256 bits
        byte[] rawBytes = masterKeyHex.getBytes();
        System.arraycopy(rawBytes, 0, keyBytes, 0, Math.min(rawBytes.length, 32));
        return new SecretKeySpec(keyBytes, "AES");
    }

    public byte[] encrypt(byte[] plainText, byte[] iv) throws Exception {
        Cipher cipher = Cipher.getInstance(ALGORITHM);
        GCMParameterSpec parameterSpec = new GCMParameterSpec(GCM_TAG_LENGTH, iv);
        cipher.init(Cipher.ENCRYPT_MODE, getSecretKey(), parameterSpec);
        return cipher.doFinal(plainText);
    }

    public byte[] decrypt(byte[] cipherText, byte[] iv) throws Exception {
        Cipher cipher = Cipher.getInstance(ALGORITHM);
        GCMParameterSpec parameterSpec = new GCMParameterSpec(GCM_TAG_LENGTH, iv);
        cipher.init(Cipher.DECRYPT_MODE, getSecretKey(), parameterSpec);
        return cipher.doFinal(cipherText);
    }

    public void encryptStream(InputStream inputStream, OutputStream outputStream, byte[] iv) throws Exception {
        Cipher cipher = Cipher.getInstance(ALGORITHM);
        GCMParameterSpec parameterSpec = new GCMParameterSpec(GCM_TAG_LENGTH, iv);
        cipher.init(Cipher.ENCRYPT_MODE, getSecretKey(), parameterSpec);

        byte[] buffer = new byte[8192];
        int bytesRead;
        while ((bytesRead = inputStream.read(buffer)) != -1) {
            byte[] output = cipher.update(buffer, 0, bytesRead);
            if (output != null) {
                outputStream.write(output);
            }
        }
        byte[] finalBytes = cipher.doFinal();
        if (finalBytes != null) {
            outputStream.write(finalBytes);
        }
    }
}
