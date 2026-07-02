package com.project.novintix.addressrequest.dto;

import com.project.novintix.enums.RejectionReason;
import com.project.novintix.enums.RequestStatus;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AddressRequestResponse {

    private Long requestId;

    private String oldAddress;

    private String newAddress;

    private String reason;

    private RequestStatus status;

    private List<RejectionReason> rejectionReasons;

}