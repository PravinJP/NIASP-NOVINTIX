package com.project.novintix.citizen.controller;

import com.project.novintix.citizen.dto.CitizenProfileRequest;
import com.project.novintix.citizen.dto.CitizenResponse;
import com.project.novintix.citizen.service.CitizenService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/citizen")
@RequiredArgsConstructor
public class CitizenController {

    private final CitizenService citizenService;

    @PostMapping("/profile")
    public ResponseEntity<CitizenResponse> createProfile(
            Authentication authentication,
            @RequestBody CitizenProfileRequest request
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                citizenService.createProfile(email, request)
        );
    }

    @GetMapping("/profile")
    public ResponseEntity<CitizenResponse> getProfile(
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                citizenService.getMyProfile(email)
        );
    }

    @GetMapping("/profile/status")
    public ResponseEntity<Boolean> getProfileStatus(
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                citizenService.isProfileCompleted(email)
        );
    }

}