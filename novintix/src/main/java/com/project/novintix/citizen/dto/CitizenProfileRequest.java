package com.project.novintix.citizen.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CitizenProfileRequest {

    @NotBlank
    private String fullName;

    @NotBlank
    private String nationalId;

    @NotBlank
    private String mobileNumber;

    @NotBlank
    private String dateOfBirth;

    @NotBlank
    private String currentAddress;

}