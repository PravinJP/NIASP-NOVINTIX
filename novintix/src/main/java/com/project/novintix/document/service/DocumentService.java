package com.project.novintix.document.service;

import com.project.novintix.document.dto.DocumentResponse;
import org.springframework.web.multipart.MultipartFile;

public interface DocumentService {

    DocumentResponse uploadDocuments(
            String userEmail,
            MultipartFile passport,
            MultipartFile pan,
            MultipartFile drivingLicense,
            MultipartFile voterId,
            MultipartFile addressProof
    );

    DocumentResponse getDocuments(String userEmail);

}