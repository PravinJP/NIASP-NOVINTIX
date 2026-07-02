package com.project.novintix.addressrequest.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AddressRequestDto {

    @NotBlank
    private String newAddress;

    @NotBlank
    private String reason;

}