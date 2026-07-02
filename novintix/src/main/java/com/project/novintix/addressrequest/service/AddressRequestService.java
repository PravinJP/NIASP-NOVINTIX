package com.project.novintix.addressrequest.service;

import com.project.novintix.addressrequest.dto.AddressRequestDto;
import com.project.novintix.addressrequest.dto.AddressRequestResponse;

import java.util.List;

public interface AddressRequestService {

    AddressRequestResponse submitRequest(
            String userEmail,
            AddressRequestDto request
    );

    List<AddressRequestResponse> getMyRequests(String userEmail);

}