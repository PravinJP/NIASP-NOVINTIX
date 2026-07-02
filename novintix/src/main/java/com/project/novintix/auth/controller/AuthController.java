package com.project.novintix.auth.controller;

import com.project.novintix.auth.dto.LoginRequest;
import com.project.novintix.auth.dto.LoginResponse;
import com.project.novintix.auth.dto.RegisterRequest;
import com.project.novintix.auth.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<String> register(
            @RequestBody RegisterRequest request
    ){

        return ResponseEntity.ok(
                authService.register(request)
        );

    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request
    ) {

        return ResponseEntity.ok(authService.login(request));

    }

}