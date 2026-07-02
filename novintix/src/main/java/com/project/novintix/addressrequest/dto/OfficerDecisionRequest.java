package com.project.novintix.addressrequest.dto;

import com.project.novintix.enums.RejectionReason;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OfficerDecisionRequest {

    private boolean approved;

    private List<RejectionReason> rejectionReasons;

}