package com.project.novintix.addressrequest.service;

import com.project.novintix.addressrequest.dto.AddressRequestDto;
import com.project.novintix.addressrequest.dto.AddressRequestResponse;
import com.project.novintix.addressrequest.entity.AddressRequest;
import com.project.novintix.addressrequest.repository.AddressRequestRepository;
import com.project.novintix.auth.entity.User;
import com.project.novintix.auth.repository.UserRepository;
import com.project.novintix.citizen.entity.Citizen;
import com.project.novintix.citizen.repository.CitizenRepository;
import com.project.novintix.enums.RequestStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AddressRequestServiceImpl implements AddressRequestService {

    private final AddressRequestRepository addressRequestRepository;
    private final UserRepository userRepository;
    private final CitizenRepository citizenRepository;

    @Override
    public AddressRequestResponse submitRequest(
            String userEmail,
            AddressRequestDto request) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Citizen citizen = citizenRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Citizen not found"));

        if (!citizen.isProfileCompleted()) {
            throw new RuntimeException("Complete profile before submitting request");
        }

        if (addressRequestRepository
                .findByCitizenAndStatus(citizen, RequestStatus.PENDING)
                .isPresent()) {

            throw new RuntimeException("Pending request already exists");
        }

        AddressRequest addressRequest = AddressRequest.builder()
                .citizen(citizen)
                .oldAddress(citizen.getCurrentAddress())
                .newAddress(request.getNewAddress())
                .reason(request.getReason())
                .status(RequestStatus.PENDING)
                .build();

        addressRequestRepository.save(addressRequest);

        return map(addressRequest);
    }

    @Override
    public List<AddressRequestResponse> getMyRequests(String userEmail) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Citizen citizen = citizenRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Citizen not found"));

        return addressRequestRepository.findByCitizen(citizen)
                .stream()
                .map(this::map)
                .toList();
    }

    private AddressRequestResponse map(AddressRequest request) {

        return AddressRequestResponse.builder()
                .requestId(request.getId())
                .oldAddress(request.getOldAddress())
                .newAddress(request.getNewAddress())
                .reason(request.getReason())
                .status(request.getStatus())
                .rejectionReasons(request.getRejectionReasons())
                .build();
    }

}