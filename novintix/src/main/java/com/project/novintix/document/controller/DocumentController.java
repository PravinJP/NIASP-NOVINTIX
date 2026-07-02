package com.project.novintix.document.controller;

import com.project.novintix.document.dto.DocumentResponse;
import com.project.novintix.document.service.DocumentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/citizen/documents")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;

    @PostMapping("/upload")
    public ResponseEntity<DocumentResponse> uploadDocuments(

            Authentication authentication,

            @RequestParam MultipartFile passport,

            @RequestParam MultipartFile pan,

            @RequestParam MultipartFile drivingLicense,

            @RequestParam MultipartFile voterId,

            @RequestParam MultipartFile addressProof

    ) {

        return ResponseEntity.ok(

                documentService.uploadDocuments(

                        authentication.getName(),

                        passport,

                        pan,

                        drivingLicense,

                        voterId,

                        addressProof

                )

        );

    }

    @GetMapping
    public ResponseEntity<DocumentResponse> getDocuments(
            Authentication authentication) {

        return ResponseEntity.ok(
                documentService.getDocuments(authentication.getName())
        );

    }

}