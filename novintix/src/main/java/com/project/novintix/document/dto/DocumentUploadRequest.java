package com.project.novintix.document.dto;

import lombok.*;
import org.springframework.web.multipart.MultipartFile;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DocumentUploadRequest {

    private MultipartFile passport;

    private MultipartFile pan;

    private MultipartFile drivingLicense;

    private MultipartFile voterId;

    private MultipartFile addressProof;

}