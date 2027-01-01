package com.smartacademic.erp.service;

import com.smartacademic.erp.dto.RegisterRequest;
import com.smartacademic.erp.entity.AppUser;
import com.smartacademic.erp.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

@Service
public class RegistrationService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public RegistrationService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public Map<String, Object> register(RegisterRequest request) {

        String name = request.getName().trim();
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);

        String phone = request.getPhone() == null
                ? null : request.getPhone().trim();

        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new IllegalArgumentException(
                    "An account with this email already exists.");
        }

        AppUser user = new AppUser(
                UUID.randomUUID().toString(),
                name,
                email,
                passwordEncoder.encode(request.getPassword()),
                "STUDENT",
                request.getDepartment(),
                request.getCourse(),
                request.getSemester(),
                phone,
                null
        );

        user.setActive(true);

        AppUser savedUser = userRepository.save(user);

        Map<String, Object> userDetails = new LinkedHashMap<>();
        userDetails.put("id", savedUser.getId());
        userDetails.put("name", savedUser.getName());
        userDetails.put("email", savedUser.getEmail());
        userDetails.put("role", savedUser.getRole());
        userDetails.put("phone", savedUser.getPhone());

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("message", "Student registration successful.");
        response.put("user", userDetails);

        return response;
    }
}