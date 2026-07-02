package com.project.novintix.officer.controller;

import com.project.novintix.addressrequest.dto.AddressRequestResponse;
import com.project.novintix.addressrequest.dto.OfficerDecisionRequest;
import com.project.novintix.officer.service.OfficerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/officer")
@RequiredArgsConstructor
public class OfficerController {

    private final OfficerService officerService;

    @GetMapping("/pending")
    public ResponseEntity<List<AddressRequestResponse>> getPendingRequests() {

        return ResponseEntity.ok(
                officerService.getPendingRequests()
        );

    }

    @PutMapping("/review/{requestId}")
    public ResponseEntity<AddressRequestResponse> reviewRequest(
            @PathVariable Long requestId,
            @RequestBody OfficerDecisionRequest request
    ) {

        return ResponseEntity.ok(
                officerService.reviewRequest(
                        requestId,
                        request
                )
        );

    }

}