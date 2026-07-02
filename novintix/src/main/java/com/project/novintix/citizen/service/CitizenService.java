package com.project.novintix.citizen.service;

import com.project.novintix.citizen.dto.CitizenProfileRequest;
import com.project.novintix.citizen.dto.CitizenResponse;

public interface CitizenService {

    CitizenResponse createProfile(
            String userEmail,
            CitizenProfileRequest request
    );

    CitizenResponse getMyProfile(String userEmail);

    boolean isProfileCompleted(String userEmail);

}