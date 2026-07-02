package com.project.novintix.citizen.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CitizenResponse {

    private Long id;

    private String fullName;

    private String nationalId;

    private String mobileNumber;

    private String dateOfBirth;

    private String currentAddress;

    private boolean profileCompleted;

}