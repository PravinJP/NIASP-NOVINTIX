package com.project.novintix.governmentrecord.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GovernmentRecordResponse {

    private String passportAddress;

    private String panAddress;

    private String drivingLicenseAddress;

    private String voterIdAddress;

}