package com.smartacademic.erp.controller;

import com.smartacademic.erp.dto.*;
import com.smartacademic.erp.service.AuthService;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/login")
    public Map<String, Object> login(
            @Valid @RequestBody LoginRequest request) {
        return service.login(request);
    }

    @PostMapping("/forgot-password")
    public ApiMessage forgot(
            @Valid @RequestBody ForgotPasswordRequest request) {
        return service.forgot(request);
    }

    @PostMapping("/reset-password")
    public ApiMessage reset(
            @Valid @RequestBody ResetPasswordRequest request) {
        return service.reset(request);
    }
}