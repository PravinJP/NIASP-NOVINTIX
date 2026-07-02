package com.project.novintix.addressrequest.controller;

import com.project.novintix.addressrequest.dto.AddressRequestDto;
import com.project.novintix.addressrequest.dto.AddressRequestResponse;
import com.project.novintix.addressrequest.service.AddressRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/citizen/address")
@RequiredArgsConstructor
public class AddressRequestController {

    private final AddressRequestService addressRequestService;

    @PostMapping("/request")
    public ResponseEntity<AddressRequestResponse> submitRequest(
            Authentication authentication,
            @RequestBody AddressRequestDto request
    ) {

        return ResponseEntity.ok(
                addressRequestService.submitRequest(
                        authentication.getName(),
                        request
                )
        );
    }

    @GetMapping("/requests")
    public ResponseEntity<List<AddressRequestResponse>> getRequests(
            Authentication authentication
    ) {

        return ResponseEntity.ok(
                addressRequestService.getMyRequests(
                        authentication.getName()
                )
        );
    }

}