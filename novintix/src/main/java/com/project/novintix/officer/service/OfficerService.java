package com.project.novintix.officer.service;

import com.project.novintix.addressrequest.dto.AddressRequestResponse;
import com.project.novintix.addressrequest.dto.OfficerDecisionRequest;

import java.util.List;

public interface OfficerService {

    List<AddressRequestResponse> getPendingRequests();

    AddressRequestResponse reviewRequest(
            Long requestId,
            OfficerDecisionRequest request
    );

}