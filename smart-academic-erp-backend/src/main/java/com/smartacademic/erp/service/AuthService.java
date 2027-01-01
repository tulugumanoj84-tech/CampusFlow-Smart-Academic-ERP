
package com.smartacademic.erp.service;

import com.smartacademic.erp.dto.*;
import com.smartacademic.erp.entity.*;
import com.smartacademic.erp.repository.*;
import com.smartacademic.erp.security.JwtService;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.MessageDigest;
import java.time.LocalDateTime;
import java.util.*;
import java.util.HexFormat;

@Service
public class AuthService {

    private final UserRepository users;
    private final PasswordResetTokenRepository tokens;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthService(
            UserRepository u,
            PasswordResetTokenRepository t,
            PasswordEncoder e,
            JwtService j) {

        users = u;
        tokens = t;
        encoder = e;
        jwt = j;
    }

    // =========================
    // STUDENT REGISTRATION
    // =========================

    @Transactional
    public ApiMessage register(RegisterRequest req) {

        String email = req.getEmail()
                .trim()
                .toLowerCase(Locale.ROOT);

        // Check duplicate email
        if (users.existsByEmailIgnoreCase(email)) {
            throw new IllegalArgumentException(
                    "An account with this email already exists."
            );
        }

        // Create student account
        AppUser student = new AppUser();

        student.setId(UUID.randomUUID().toString());
        student.setName(req.getName().trim());
        student.setEmail(email);

        // Encrypt password using BCrypt
        student.setPassword(
                encoder.encode(req.getPassword())
        );

        // Public registration is always STUDENT
        student.setRole("STUDENT");

        student.setPhone(req.getPhone());
        student.setDepartment(req.getDepartment());
        student.setCourse(req.getCourse());
        student.setSemester(req.getSemester());

        student.setActive(true);

        users.save(student);

        return new ApiMessage(
                "Student registration successful. You can now log in."
        );
    }

    // =========================
    // LOGIN
    // =========================

    public Map<String, Object> login(LoginRequest req) {

        AppUser u = users.findByEmailIgnoreCase(req.email())
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Invalid email or password"
                        )
                );

        if (!u.isActive()
                || !encoder.matches(req.password(), u.getPassword())) {

            throw new IllegalArgumentException(
                    "Invalid email or password"
            );
        }

        Map<String, Object> out = new LinkedHashMap<>();

        out.put("token", jwt.generate(u.getEmail(), u.getRole()));
        out.put("user", toUser(u));

        return out;
    }

    // =========================
    // USER RESPONSE
    // =========================

    public Map<String, Object> toUser(AppUser u) {

        Map<String, Object> m = new LinkedHashMap<>();

        m.put("id", u.getId());
        m.put("name", u.getName());
        m.put("email", u.getEmail());
        m.put("role", u.getRole());
        m.put("department", u.getDepartment());
        m.put("course", u.getCourse());
        m.put("semester", u.getSemester());
        m.put("phone", u.getPhone());
        m.put("designation", u.getDesignation());

        return m;
    }

    // =========================
    // FORGOT PASSWORD
    // =========================

    @Transactional
    public ApiMessage forgot(ForgotPasswordRequest req) {

        users.findByEmailIgnoreCase(req.email())
                .filter(AppUser::isActive)
                .ifPresent(u -> {

                    String raw = UUID.randomUUID().toString()
                            + UUID.randomUUID();

                    String hash = sha(raw);

                    tokens.save(
                            new PasswordResetToken(
                                    hash,
                                    u.getEmail(),
                                    LocalDateTime.now().plusMinutes(30)
                            )
                    );

                    // Development mode only
                    System.out.println(
                            "\n[ERP PASSWORD RESET - DEVELOPMENT ONLY] "
                            + "email=" + u.getEmail()
                            + " token=" + raw
                            + " expires in 30 minutes\n"
                    );
                });

        return new ApiMessage(
                "If the account exists, password reset instructions will be sent."
        );
    }

    // =========================
    // RESET PASSWORD
    // =========================

    @Transactional
    public ApiMessage reset(ResetPasswordRequest req) {

        PasswordResetToken t = tokens.findByTokenHash(sha(req.token()))
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Invalid or expired reset token"
                        )
                );

        if (t.isUsed()
                || t.getExpiresAt().isBefore(LocalDateTime.now())) {

            throw new IllegalArgumentException(
                    "Invalid or expired reset token"
            );
        }

        AppUser u = users.findByEmailIgnoreCase(t.getEmail())
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Invalid reset request"
                        )
                );

        u.setPassword(
                encoder.encode(req.newPassword())
        );

        t.setUsed(true);

        return new ApiMessage(
                "Password has been reset successfully."
        );
    }

    // =========================
    // TOKEN HASHING
    // =========================

    private String sha(String s) {

        try {

            return HexFormat.of().formatHex(
                    MessageDigest.getInstance("SHA-256")
                            .digest(s.getBytes())
            );

        } catch (Exception e) {

            throw new IllegalStateException(e);
        }
    }
}
