package com.project.novintix.document.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DocumentResponse {

    private String passport;

    private String pan;

    private String drivingLicense;

    private String voterId;

    private String addressProof;

}