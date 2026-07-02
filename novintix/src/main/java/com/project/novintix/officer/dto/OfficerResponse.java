package com.project.novintix.officer.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OfficerResponse {

    private Long id;

    private String employeeId;

    private String fullName;

    private String designation;

}